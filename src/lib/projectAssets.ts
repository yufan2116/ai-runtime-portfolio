/** 静态资源根路径：对应 public/projects/{slug}/ */
export const PROJECTS_MEDIA_ROOT = '/projects'

export function projectAssetPath(slug: string, file: string): string {
  const normalized = file.replace(/^\//, '')
  return `${PROJECTS_MEDIA_ROOT}/${slug}/${normalized}`
}

export function projectJsonPath(slug: string): string {
  return `${PROJECTS_MEDIA_ROOT}/${slug}/project.json`
}

export const PROJECT_INDEX_PATH = `${PROJECTS_MEDIA_ROOT}/index.json`
