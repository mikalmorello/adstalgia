// Squares up one ad in a photo, given the four corners of its border in pixels from the top left.
//   swift scripts/flatten.swift photo.jpg out.jpg  x1 y1  x2 y2  x3 y3  x4 y4
// Corners go clockwise: top left, top right, bottom right, bottom left.
import CoreImage
import Foundation

let args = CommandLine.arguments
guard args.count == 11, let photo = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else {
  fputs("usage: flatten.swift photo out x1 y1 x2 y2 x3 y3 x4 y4\n", stderr)
  exit(1)
}
let n = args[3...].compactMap { Double($0).map { CGFloat($0) } }
// Core Image counts from the bottom left.
let corner = { (i: Int) in CIVector(x: n[i * 2], y: photo.extent.height - n[i * 2 + 1]) }
let flat = photo.applyingFilter("CIPerspectiveCorrection", parameters: [
  "inputTopLeft": corner(0), "inputTopRight": corner(1), "inputBottomRight": corner(2), "inputBottomLeft": corner(3),
])
try CIContext().writeJPEGRepresentation(of: flat, to: URL(fileURLWithPath: args[2]), colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!,
  options: [CIImageRepresentationOption(rawValue: kCGImageDestinationLossyCompressionQuality as String): 0.95])
