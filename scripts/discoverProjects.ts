import fs from 'node:fs'
import path from 'node:path'

export const PROJECTS_DIR = path.resolve(
  import.meta.dirname,
  '../public/projects',
)

export function discoverProjectSlugs(projectsDir = PROJECTS_DIR): string[] {
  if (!fs.existsSync(projectsDir)) return []

  return fs
    .readdirSync(projectsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) =>
      fs.existsSync(path.join(projectsDir, name, 'project.json')),
    )
    .sort((a, b) => a.localeCompare(b))
}

export function writeProjectIndex(projectsDir = PROJECTS_DIR): string[] {
  const slugs = discoverProjectSlugs(projectsDir)
  const indexPath = path.join(projectsDir, 'index.json')
  const content = `${JSON.stringify({ projects: slugs }, null, 2)}\n`

  if (!fs.existsSync(indexPath) || fs.readFileSync(indexPath, 'utf8') !== content) {
    fs.writeFileSync(indexPath, content, 'utf8')
  }

  return slugs
}
