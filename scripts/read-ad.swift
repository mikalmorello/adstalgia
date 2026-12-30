// Reads the words and where they sit, with the text reader built into macOS (nothing is uploaded).
//   swift scripts/read-ad.swift ad.jpg > words.json
import AppKit
import Vision

let image = NSImage(contentsOfFile: CommandLine.arguments[1])!.cgImage(forProposedRect: nil, context: nil, hints: nil)!
let request = VNRecognizeTextRequest()
request.recognitionLevel = .accurate
request.usesLanguageCorrection = true
try VNImageRequestHandler(cgImage: image).perform([request])
let lines = ((request.results as? [VNRecognizedTextObservation]) ?? []).map { line -> [String: Any] in
    let top = line.topCandidates(1)[0]
    let place = { (box: CGRect) -> [String: Any] in ["x": box.minX, "y": 1 - box.maxY, "w": box.width, "h": box.height] }
    // Each word with its own place, so the spacing of the original can be kept.
    let words = top.string.split(separator: " ").map { word -> [String: Any] in
        var at = place((try? top.boundingBox(for: word.startIndex..<word.endIndex))?.boundingBox ?? line.boundingBox)
        at["text"] = String(word)
        return at
    }
    var out = place(line.boundingBox)
    out["text"] = top.string
    out["words"] = words
    return out
}
print(String(data: try JSONSerialization.data(withJSONObject: lines), encoding: .utf8)!)
