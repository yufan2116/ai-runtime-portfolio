import path from 'node:path'
import type { Plugin } from 'vite'
import {
  PROJECTS_DIR,
  writeProjectIndex,
} from './scripts/discoverProjects'

function shouldRegenerateIndex(changedPath: string): boolean {
  const normalized = changedPath.replace(/\\/g, '/')
  if (!normalized.includes('/public/projects/')) return false
  return (
    normalized.endsWith('/project.json') ||
    normalized.endsWith('/projects') ||
    /\/public\/projects\/[^/]+\/?$/.test(normalized)
  )
}

export function projectIndexPlugin(): Plugin {
  let projectsDir = PROJECTS_DIR

  const syncIndex = () => {
    const slugs = writeProjectIndex(projectsDir)
    console.log(
      `[project-index] ${slugs.length} project(s): ${slugs.join(', ') || '(none)'}`,
    )
  }

  return {
    name: 'project-index',
    configResolved(config) {
      projectsDir = path.resolve(config.root, 'public/projects')
    },
    buildStart() {
      syncIndex()
    },
    configureServer(server) {
      syncIndex()

      const regenerate = (file: string) => {
        if (shouldRegenerateIndex(file)) syncIndex()
      }

      server.watcher.on('add', regenerate)
      server.watcher.on('unlink', regenerate)
      server.watcher.on('addDir', regenerate)
      server.watcher.on('unlinkDir', regenerate)
    },
  }
}
