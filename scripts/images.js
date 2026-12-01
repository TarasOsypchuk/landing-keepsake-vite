import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const groups = [
  { src: 'images-src/works', dest: 'src/assets/images', widths: [400, 800] },
  { src: 'images-src/journal', dest: 'src/assets/images', widths: [300, 600] },
  { src: 'images-src/avatar', dest: 'src/assets/images', widths: [96, 192] },
]

const sizes = {}

for (const group of groups) {
  const files = fs.readdirSync(group.src).filter((f) => /\.(jpe?g|png)$/i.test(f))

  for (const file of files) {
    const name = path.parse(file).name
    const input = path.join(group.src, file)
    const meta = await sharp(input).metadata()

    sizes[file] = { original: `${meta.width}x${meta.height}` }

    for (const w of group.widths) {
      if (w > meta.width) {
        console.warn(`⚠ Skipping ${w}px for ${file} — original is only ${meta.width}px`)
        continue
      }

      const base = `${name}-${w}`

      await sharp(input).resize(w).avif({ quality: 60 }).toFile(`${group.dest}/${base}.avif`)
      await sharp(input).resize(w).webp({ quality: 75 }).toFile(`${group.dest}/${base}.webp`)
      await sharp(input).resize(w).jpeg({ quality: 80 }).toFile(`${group.dest}/${base}.jpg`)

      sizes[file] = {
        ...sizes[file],
        [`avif_${w}`]: fs.statSync(`${group.dest}/${base}.avif`).size,
        [`webp_${w}`]: fs.statSync(`${group.dest}/${base}.webp`).size,
        [`jpeg_${w}`]: fs.statSync(`${group.dest}/${base}.jpg`).size,
      }

      console.log(`✔ ${base} — avif/webp/jpeg`)
    }
  }
}

console.log('\n📊 Розміри файлів (bytes):')
console.table(sizes)
