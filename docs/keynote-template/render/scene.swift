// Compose MacBook + 2 iPhones in a perspective studio scene and render a transparent PNG with contact shadows.
// usage: scene <macUsdz> <iphoneUsdz> <layout: hero|side> <out.png> <width> <height> [macScreen] [iphoneL] [iphoneR]
// Run it through ../render-devices.sh rather than by hand.
import SceneKit
import Metal
import AppKit
import CoreImage

let a = CommandLine.arguments
let macURL = URL(fileURLWithPath: a[1]), phoneURL = URL(fileURLWithPath: a[2])
let layout = a[3]
let outURL = URL(fileURLWithPath: a[4])
let W = CGFloat(Double(a[5])!), H = CGFloat(Double(a[6])!)
// Load a screenshot and centre-crop it to the screen's aspect ratio so it never stretches.
func optImage(_ i: Int, aspect: CGFloat) -> CGImage? {
    guard a.count > i, !a[i].isEmpty, let ns = NSImage(contentsOfFile: a[i]) else { return nil }
    var r = CGRect(origin: .zero, size: ns.size)
    guard let img = ns.cgImage(forProposedRect: &r, context: nil, hints: nil) else { return nil }
    let w = CGFloat(img.width), h = CGFloat(img.height)
    let crop = w / h > aspect ? CGRect(x: (w - h * aspect) / 2, y: 0, width: h * aspect, height: h)
                              : CGRect(x: 0, y: (h - w / aspect) / 2, width: w, height: w / aspect)
    return img.cropping(to: crop.integral) ?? img
}
let macShot = optImage(7, aspect: 3456.0 / 2234.0)          // MacBook Pro display
let phoneShotL = optImage(8, aspect: 1179.0 / 2556.0)       // iPhone Pro / Pro Max
let phoneShotR = optImage(9, aspect: 1179.0 / 2556.0)

let scene = SCNScene()
scene.background.contents = NSColor.clear

// ---------- studio environment (for reflections / PBR)
func envImage() -> CGImage {
    let w = 2048, h = 1024
    let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.setFillColor(CGColor(gray: 0.22, alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
    ctx.setFillColor(CGColor(gray: 0.12, alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: w, height: h / 2 - 40))
    let soft: (CGRect, CGFloat) -> Void = { r, g in
        ctx.saveGState(); ctx.setShadow(offset: .zero, blur: 80, color: CGColor(gray: g, alpha: 1))
        ctx.setFillColor(CGColor(gray: g, alpha: 1)); ctx.fill(r); ctx.restoreGState()
    }
    soft(CGRect(x: 650, y: 780, width: 750, height: 200), 1.0)
    soft(CGRect(x: 80, y: 460, width: 160, height: 320), 0.9)
    soft(CGRect(x: 1780, y: 460, width: 160, height: 320), 0.75)
    soft(CGRect(x: 850, y: 520, width: 350, height: 140), 0.5)
    return ctx.makeImage()!
}
scene.lightingEnvironment.contents = envImage()
scene.lightingEnvironment.intensity = 1.5

// ---------- load models
func load(_ url: URL) -> SCNNode {
    let s = try! SCNScene(url: url, options: nil)
    let n = SCNNode()
    for c in s.rootNode.childNodes { n.addChildNode(c) }
    // sit on the floor (y = 0)
    let (lo, _) = n.boundingBox
    let holder = SCNNode(); n.position = SCNVector3(0, -lo.y, 0); holder.addChildNode(n)
    return holder
}
func screenMaterial(_ root: SCNNode, _ name: String) -> SCNMaterial? {
    var found: SCNMaterial?
    root.enumerateChildNodes { n, stop in
        if let m = n.geometry?.materials.first(where: { $0.name == name }) { found = m; stop.pointee = true }
    }
    return found
}
func setScreen(_ root: SCNNode, _ matName: String, _ img: CGImage?, _ gain: CGFloat = 1.0) {
    guard let img = img, let m = screenMaterial(root, matName) else { return }
    // unlit: the screenshot shows its true colours; the glass layers above still add reflections
    m.lightingModel = .constant
    m.diffuse.contents = img
    m.diffuse.wrapS = .clamp; m.diffuse.wrapT = .clamp
    m.emission.contents = NSColor.black
    m.multiply.contents = NSColor(white: min(1, gain), alpha: 1)
}

let mac = load(macURL)
// the Mac's display glass is two near-opaque black layers; thin them so the screen reads but still reflects
mac.enumerateChildNodes { n, _ in
    for m in n.geometry?.materials ?? [] {
        switch m.name ?? "" {
        case "Display_glass_nanotexture": m.transparent.contents = nil; m.transparency = 0.0
        case "Display_glass": m.transparent.contents = nil; m.transparency = 0.10
        default: break
        }
    }
}
let phoneL = load(phoneURL)
let phoneR = load(phoneURL)
setScreen(mac, "OLED", macShot)
setScreen(phoneL, "COLOUR_Black_Screen", phoneShotL)
setScreen(phoneR, "COLOUR_Black_Screen", phoneShotR)
// phoneR was loaded separately so its materials are independent of phoneL
for n in [mac, phoneL, phoneR] { scene.rootNode.addChildNode(n) }

func deg(_ d: Double) -> CGFloat { CGFloat(d * .pi / 180) }
func place(_ n: SCNNode, x: Double, z: Double, yaw: Double) {
    n.position = SCNVector3(x, 0, z); n.eulerAngles = SCNVector3(0, deg(yaw), 0)
}

// ---------- layouts (units ≈ cm; Mac lid is ~20 tall, iPhone ~16.3)
var camYaw = 0.0, camPitch = 12.0, camDist = 130.0, fov = 26.0
var target = SCNVector3(0, 8.5, 0)
switch layout {
case "hero":
    place(mac, x: 0, z: 0, yaw: -16)
    place(phoneL, x: -13.5, z: 19, yaw: 16)
    place(phoneR, x: 22, z: 7, yaw: -30)
    camYaw = 5; camPitch = 6; camDist = 90; fov = 24; target = SCNVector3(2.5, 11.5, 7)
case "side":
    place(mac, x: 8, z: -2, yaw: 24)
    place(phoneL, x: -19, z: 9, yaw: 30)
    place(phoneR, x: -11.5, z: 19, yaw: 20)
    camYaw = -2; camPitch = 7; camDist = 114; fov = 24; target = SCNVector3(-17.5, 10, 6)
default: break
}

// ---------- shadow-catching floor
let floor = SCNFloor(); floor.reflectivity = 0
let fm = SCNMaterial(); fm.lightingModel = ProcessInfo.processInfo.environment["DEBUGFLOOR"] != nil ? .lambert : .shadowOnly; fm.diffuse.contents = NSColor.white; floor.materials = [fm]
scene.rootNode.addChildNode(SCNNode(geometry: floor))

// key light casting soft shadows
let key = SCNLight(); key.type = .directional; key.intensity = 900
key.castsShadow = false; key.shadowMode = .deferred
key.shadowRadius = 22; key.shadowSampleCount = 64; key.shadowMapSize = CGSize(width: 4096, height: 4096)
key.shadowColor = NSColor(white: 0, alpha: 0.45)
key.orthographicScale = 70; key.automaticallyAdjustsShadowProjection = false; key.zNear = 1; key.zFar = 400
let keyNode = SCNNode(); keyNode.light = key
keyNode.eulerAngles = SCNVector3(deg(-72), deg(-12), 0)
keyNode.position = SCNVector3(0, 0, 0)
keyNode.localTranslate(by: SCNVector3(0, 0, 150))
scene.rootNode.addChildNode(keyNode)
// tight contact shadow light (straight down, sharper)
let contact = SCNLight(); contact.type = .directional; contact.intensity = 0
contact.castsShadow = false; contact.shadowMode = .deferred
contact.shadowRadius = 6; contact.shadowSampleCount = 32; contact.shadowMapSize = CGSize(width: 4096, height: 4096)
contact.shadowColor = NSColor(white: 0, alpha: 0.35)
contact.orthographicScale = 70; contact.automaticallyAdjustsShadowProjection = false; contact.zNear = 1; contact.zFar = 400
let contactNode = SCNNode(); contactNode.light = contact
contactNode.eulerAngles = SCNVector3(deg(-90), 0, 0)
contactNode.position = SCNVector3(0, 150, 0)
scene.rootNode.addChildNode(contactNode)
let amb = SCNLight(); amb.type = .ambient; amb.intensity = 120
let ambNode = SCNNode(); ambNode.light = amb; scene.rootNode.addChildNode(ambNode)

// ---------- perspective camera
let cam = SCNCamera()
cam.fieldOfView = CGFloat(fov); cam.zNear = 1; cam.zFar = 2000
cam.wantsHDR = true; cam.exposureOffset = 0.1
cam.screenSpaceAmbientOcclusionIntensity = 0
cam.screenSpaceAmbientOcclusionRadius = 2
let camNode = SCNNode(); camNode.camera = cam
let cy = deg(camYaw), cp = deg(camPitch)
camNode.position = SCNVector3(target.x + CGFloat(camDist) * sin(cy) * cos(cp),
                              target.y + CGFloat(camDist) * sin(cp),
                              target.z + CGFloat(camDist) * cos(cy) * cos(cp))
camNode.look(at: target)
scene.rootNode.addChildNode(camNode)

let r = SCNRenderer(device: MTLCreateSystemDefaultDevice()!, options: nil)
r.scene = scene; r.pointOfView = camNode
let img = r.snapshot(atTime: 0, with: CGSize(width: W, height: H), antialiasingMode: .multisampling4X)
func cg(_ i: NSImage) -> CGImage { var r = CGRect(origin: .zero, size: i.size); return i.cgImage(forProposedRect: &r, context: nil, hints: nil)! }
let beauty = CIImage(cgImage: cg(img))

// ---------- footprint pass: devices squashed onto the floor, flat black -> blurred into contact shadows
scene.lightingEnvironment.contents = nil
let black = SCNMaterial(); black.lightingModel = .constant; black.diffuse.contents = NSColor.black; black.isDoubleSided = true
for holder in [mac, phoneL, phoneR] {
    holder.scale = SCNVector3(1, 0.002, 1)
    holder.enumerateChildNodes { n, _ in
        if let g = n.geometry { let c = g.copy() as! SCNGeometry; c.materials = [black]; n.geometry = c }
    }
}
scene.rootNode.enumerateChildNodes { n, _ in if n.geometry is SCNFloor { n.isHidden = true } }
let r2 = SCNRenderer(device: MTLCreateSystemDefaultDevice()!, options: nil)
r2.scene = scene; r2.pointOfView = camNode
let foot = CIImage(cgImage: cg(r2.snapshot(atTime: 0, with: CGSize(width: W, height: H), antialiasingMode: .multisampling4X)))

let k = W / 1600
func shadow(_ blur: CGFloat, _ opacity: CGFloat) -> CIImage {
    foot.applyingFilter("CIColorMatrix", parameters: ["inputAVector": CIVector(x: 0, y: 0, z: 0, w: opacity)])
        .clampedToExtent().applyingGaussianBlur(sigma: Double(blur * k)).cropped(to: foot.extent)
}
let final = beauty.composited(over: shadow(5, 0.55).composited(over: shadow(26, 0.32)))
let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
try! ctx.writePNGRepresentation(of: final, to: outURL, format: .RGBA8, colorSpace: cs)
print("ok", outURL.path)
