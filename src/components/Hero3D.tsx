'use client'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Hero3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.parentElement!.clientWidth, 600)
    renderer.setClearColor(0x050510, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, canvas.parentElement!.clientWidth / 600, 0.1, 100)
    camera.position.set(0, 0, 6)

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))
    const light1 = new THREE.DirectionalLight(0xa78bfa, 1.4)
    light1.position.set(3, 5, 5)
    scene.add(light1)
    const light2 = new THREE.DirectionalLight(0x38bdf8, 0.9)
    light2.position.set(-4, -2, 3)
    scene.add(light2)
    const light3 = new THREE.PointLight(0x10b981, 0.8, 20)
    light3.position.set(0, -3, 2)
    scene.add(light3)

    // Resume card factory
    function makeCard(accentColor: number, x: number, y: number, z: number, ry: number) {
      const group = new THREE.Group()
      // Card body
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 2.4, 0.07),
        new THREE.MeshPhongMaterial({ color: 0x0d0d25, shininess: 100, specular: 0x5555cc })
      )
      group.add(body)
      // Glowing border
      const border = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, 2.45, 0.045),
        new THREE.MeshPhongMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.2, shininess: 150 })
      )
      border.position.z = -0.015
      group.add(border)
      // Avatar circle
      const avatar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.05, 32),
        new THREE.MeshPhongMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.35 })
      )
      avatar.rotation.x = Math.PI / 2
      avatar.position.set(0, 0.85, 0.06)
      group.add(avatar)
      // Text lines
      const lineWidths = [0.55, 1.1, 0.9, 1.1, 0.75, 1.0, 0.65]
      const lineColors = [0x334155, 0x1e3a5f, 0x334155, 0x1e3a5f, 0x334155, 0x1e3a5f, 0x334155]
      lineWidths.forEach((w, i) => {
        const line = new THREE.Mesh(
          new THREE.BoxGeometry(w, 0.055, 0.04),
          new THREE.MeshPhongMaterial({ color: lineColors[i], emissive: lineColors[i], emissiveIntensity: 0.2 })
        )
        line.position.set(w / 2 - 0.75, 0.45 - i * 0.24, 0.07)
        group.add(line)
      })
      group.position.set(x, y, z)
      group.rotation.y = ry
      return group
    }

    const cards = [
      makeCard(0x7c3aed, -2.9, 0.15, -1.2, 0.28),
      makeCard(0x0ea5e9, 0, 0, 0.6, -0.03),
      makeCard(0x10b981, 2.9, -0.15, -1.2, -0.28),
    ]
    cards.forEach(c => scene.add(c))

    // Floating particles
    const particleCount = 300
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const palette = [[0.47, 0.23, 0.93], [0.22, 0.74, 0.98], [0.2, 0.82, 0.6], [0.96, 0.45, 0.71]]
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2
      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = c[0]; colors[i * 3 + 1] = c[1]; colors[i * 3 + 2] = c[2]
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particles = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.7 }))
    scene.add(particles)

    // Mouse interaction
    let mx = 0, my = 0
    const onMouseMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect()
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2
      my = -((e.clientY - r.top) / r.height - 0.5) * 2
    }
    canvas.addEventListener('mousemove', onMouseMove)

    // Animation loop
    let t = 0, animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      t += 0.012
      cards[0].position.y = 0.15 + Math.sin(t) * 0.2
      cards[1].position.y = Math.sin(t + 1.2) * 0.25
      cards[2].position.y = -0.15 + Math.sin(t + 2.4) * 0.2
      cards[0].rotation.y = 0.28 + mx * 0.08
      cards[1].rotation.y = -0.03 + mx * 0.1
      cards[2].rotation.y = -0.28 + mx * 0.08
      cards.forEach(c => { c.rotation.x += (my * 0.05 - c.rotation.x) * 0.06 })
      particles.rotation.y = t * 0.025
      particles.rotation.x = t * 0.012
      camera.position.x += (mx * 0.35 - camera.position.x) * 0.04
      camera.position.y += (my * 0.25 - camera.position.y) * 0.04
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = canvas.parentElement!.clientWidth
      renderer.setSize(w, 600)
      camera.aspect = w / 600
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      canvas.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="block w-full" style={{ height: 600 }} />
}
