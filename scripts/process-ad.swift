// One ad from one camera photo: square it up, turn the paper white while keeping the inks, level the print.
//   process-ad photo out.jpg gray|color  x1 y1 x2 y2 x3 y3 x4 y4  paperX paperY paperW paperH
// Corners go clockwise from top left; "paper" is any blank patch of the same page. All in photo pixels
// from the top left. Prints the four numbers of the levelling, so text can be moved the same way.
import AppKit
import CoreImage

let args = CommandLine.arguments
guard args.count == 16, let photo = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else {
    fputs("usage: process-ad photo out gray|color x1 y1 x2 y2 x3 y3 x4 y4 px py pw ph\n", stderr)
    exit(1)
}
let gray = args[3] == "gray"
let n = args[4...].map { CGFloat(Double($0)!) }
let srgb = CGColorSpace(name: CGColorSpace.sRGB)!
let context = CIContext()

func bitmap(_ image: CIImage) -> (w: Int, h: Int, rgba: [UInt8]) {
    let w = Int(image.extent.width), h = Int(image.extent.height)
    var data = [UInt8](repeating: 0, count: w * h * 4)
    data.withUnsafeMutableBytes { context.render(image, toBitmap: $0.baseAddress!, rowBytes: w * 4, bounds: image.extent, format: .RGBA8, colorSpace: srgb) }
    return (w, h, data)
}
// Core Image counts from the bottom left.
let corner = { (i: Int) in CIVector(x: n[i * 2], y: photo.extent.height - n[i * 2 + 1]) }
let flat = bitmap(photo.applyingFilter("CIPerspectiveCorrection", parameters: [
    "inputTopLeft": corner(0), "inputTopRight": corner(1), "inputBottomRight": corner(2), "inputBottomLeft": corner(3),
]))
let patch = bitmap(photo.cropped(to: CGRect(x: n[8], y: photo.extent.height - n[9] - n[11], width: n[10], height: n[11])))
let paper = (0..<3).map { c -> Double in
    let values = stride(from: c, to: patch.rgba.count, by: 4).map { patch.rgba[$0] }.sorted()
    return Double(values[values.count / 2])
}

// The squared-up photo, otherwise untouched, for "Original scan".
var raw = flat.rgba
let untouched = raw.withUnsafeMutableBytes {
    CGContext(data: $0.baseAddress, width: flat.w, height: flat.h, bitsPerComponent: 8, bytesPerRow: flat.w * 4, space: srgb, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!.makeImage()!
}
try NSBitmapImageRep(cgImage: untouched).representation(using: .jpeg, properties: [.compressionFactor: 0.8])!.write(to: URL(fileURLWithPath: args[2].replacingOccurrences(of: ".jpg", with: "-original.jpg")))

// Paper becomes white and solid ink stays solid; everything between is measured against the paper.
let w = flat.w, h = flat.h
var pixels = [Double](repeating: 0, count: w * h * 3)
var light = [Double](repeating: 0, count: w * h)
let black = 0.22, white = 0.93
for i in 0..<(w * h) {
    var c = (0..<3).map { Double(flat.rgba[i * 4 + $0]) / paper[$0] }
    let l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]
    c = c.map { gray ? l : l + ($0 - l) * 1.2 }
    for k in 0..<3 { pixels[i * 3 + k] = pow(min(max((c[k] - black) / (white - black), 0), 1), 1.5) * 255 }
    light[i] = 0.3 * pixels[i * 3] + 0.59 * pixels[i * 3 + 1] + 0.11 * pixels[i * 3 + 2]
}

// How far a point moves down: tilt, tilt that changes down the page, bow, and bow that changes.
func shift(_ x: Int, _ y: Int, _ p: [Double]) -> Double {
    let u = Double(x) / Double(w) - 0.5, v = Double(y) / Double(h) - 0.5
    return p[0] * u + p[1] * u * v + p[2] * u * u + p[3] * u * u * v
}
var ink: [(Int, Int)] = []
for y in stride(from: h / 40, to: h - h / 40, by: max(1, h / 1600)) {
    for x in stride(from: w * 8 / 100, to: w * 92 / 100, by: max(2, w / 500)) where light[y * w + x] < 90 { ink.append((x, y)) }
}
// Level lines pile their ink into few rows, so the rows' squared totals are highest.
func score(_ p: [Double]) -> Double {
    var rows = [Double](repeating: 0, count: h + 400)
    for (x, y) in ink {
        let at = Double(y) + shift(x, y, p) + 200
        let low = Int(at), part = at - Double(low)
        rows[low] += 1 - part
        rows[low + 1] += part
    }
    return rows.reduce(0) { $0 + $1 * $1 }
}
var best = [0.0, 0, 0, 0]
var top = score(best)
for step in [16.0, 8, 4, 2, 1, 0.5] {
    var moved = true
    while moved {
        moved = false
        for i in 0..<4 {
            for by in [step, -step] {
                var next = best
                next[i] += by
                let s = score(next)
                if s > top && abs(next[i]) <= 120 { best = next; top = s; moved = true }
            }
        }
    }
}

var out = [UInt8](repeating: 255, count: w * h * 4)
for y in 0..<h {
    for x in 0..<w {
        let from = min(max(Double(y) - shift(x, y, best), 0), Double(h - 1))
        let low = Int(from), part = from - Double(low), next = min(low + 1, h - 1)
        for k in 0..<3 {
            out[(y * w + x) * 4 + k] = UInt8(pixels[(low * w + x) * 3 + k] * (1 - part) + pixels[(next * w + x) * 3 + k] * part)
        }
    }
}
let image = out.withUnsafeMutableBytes {
    CGContext(data: $0.baseAddress, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w * 4, space: srgb, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!.makeImage()!
}
try NSBitmapImageRep(cgImage: image).representation(using: .jpeg, properties: [.compressionFactor: 0.82])!.write(to: URL(fileURLWithPath: args[2]))
print(best.map { String($0) }.joined(separator: " "), w, h)
