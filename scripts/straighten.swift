// Levels sloping or bowed lines of print in a flattened ad, using the print itself.
//   swift scripts/straighten.swift flat.jpg out.jpg
// Prints the four numbers of the correction, so text positions can be moved the same way.
import AppKit

let args = CommandLine.arguments
let source = NSBitmapImageRep(data: try Data(contentsOf: URL(fileURLWithPath: args[1])))!.cgImage!
let w = source.width, h = source.height
var pixels = [UInt8](repeating: 255, count: w * h)
let gray = CGColorSpaceCreateDeviceGray()
pixels.withUnsafeMutableBytes {
    CGContext(data: $0.baseAddress, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w, space: gray, bitmapInfo: 0)!
        .draw(source, in: CGRect(x: 0, y: 0, width: w, height: h))
}

// How far a point moves down: tilt, tilt that changes down the page, bow, and bow that changes.
func shift(_ x: Int, _ y: Int, _ p: [Double]) -> Double {
    let u = Double(x) / Double(w) - 0.5, v = Double(y) / Double(h) - 0.5
    return p[0] * u + p[1] * u * v + p[2] * u * u + p[3] * u * u * v
}

// The ink, leaving out the border round the ad.
var ink: [(Int, Int)] = []
for y in stride(from: h / 40, to: h - h / 40, by: 1) {
    for x in stride(from: w * 8 / 100, to: w * 92 / 100, by: 2) where pixels[y * w + x] < 110 { ink.append((x, y)) }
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

var out = [UInt8](repeating: 255, count: w * h)
for y in 0..<h {
    for x in 0..<w {
        let from = min(max(Double(y) - shift(x, y, best), 0), Double(h - 1))
        let low = Int(from), part = from - Double(low)
        out[y * w + x] = UInt8(Double(pixels[low * w + x]) * (1 - part) + Double(pixels[min(low + 1, h - 1) * w + x]) * part)
    }
}
let image = out.withUnsafeMutableBytes {
    CGContext(data: $0.baseAddress, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w, space: gray, bitmapInfo: 0)!.makeImage()!
}
try NSBitmapImageRep(cgImage: image).representation(using: .jpeg, properties: [.compressionFactor: 0.85])!.write(to: URL(fileURLWithPath: args[2]))
print(best.map { String($0) }.joined(separator: " "))
