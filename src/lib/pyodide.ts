declare global {
  interface Window {
    loadPyodide: (options: { indexURL: string }) => Promise<PyodideInterface>
  }
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>
  setStdout: (opts: { batched: (s: string) => void }) => void
  setStderr: (opts: { batched: (s: string) => void }) => void
  loadPackage: (packages: string[]) => Promise<unknown>
}

let pyodidePromise: Promise<PyodideInterface> | null = null
const loadedPackages = new Set<string>()

export function getPyodide(): Promise<PyodideInterface> {
  if (!pyodidePromise) {
    pyodidePromise = window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    })
  }
  return pyodidePromise
}

const IMAGE_PREFIX = 'data:image/png;base64,'

export interface RunResult {
  stdout: string
  error: string | null
  images: string[]
}

export async function runPython(code: string, packages?: string[]): Promise<RunResult> {
  const pyodide = await getPyodide()
  if (packages && packages.length > 0) {
    const toLoad = packages.filter((p) => !loadedPackages.has(p))
    if (toLoad.length > 0) {
      await pyodide.loadPackage(toLoad)
      toLoad.forEach((p) => loadedPackages.add(p))
    }
  }
  let stdout = ''
  pyodide.setStdout({ batched: (s: string) => (stdout += s + '\n') })
  pyodide.setStderr({ batched: (s: string) => (stdout += s + '\n') })
  try {
    await pyodide.runPythonAsync(code)
    return splitImages(stdout.trim())
  } catch (err) {
    const msg = String(err)
    const lastLine = msg.trim().split('\n').pop() ?? msg
    const { stdout: cleanStdout, images } = splitImages(stdout.trim())
    return { stdout: cleanStdout, error: lastLine, images }
  }
}

function splitImages(raw: string): RunResult {
  const lines = raw.split('\n')
  const images: string[] = []
  const textLines: string[] = []
  for (const line of lines) {
    if (line.startsWith(IMAGE_PREFIX)) {
      images.push(line)
    } else {
      textLines.push(line)
    }
  }
  return { stdout: textLines.join('\n').trim(), error: null, images }
}
