declare global {
  interface Window {
    loadPyodide: (options: { indexURL: string }) => Promise<PyodideInterface>
  }
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>
  setStdout: (opts: { batched: (s: string) => void }) => void
  setStderr: (opts: { batched: (s: string) => void }) => void
}

let pyodidePromise: Promise<PyodideInterface> | null = null

export function getPyodide(): Promise<PyodideInterface> {
  if (!pyodidePromise) {
    pyodidePromise = window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    })
  }
  return pyodidePromise
}

export async function runPython(
  code: string,
): Promise<{ stdout: string; error: string | null }> {
  const pyodide = await getPyodide()
  let stdout = ''
  pyodide.setStdout({ batched: (s: string) => (stdout += s + '\n') })
  pyodide.setStderr({ batched: (s: string) => (stdout += s + '\n') })
  try {
    await pyodide.runPythonAsync(code)
    return { stdout: stdout.trim(), error: null }
  } catch (err) {
    const msg = String(err)
    const lastLine = msg.trim().split('\n').pop() ?? msg
    return { stdout: stdout.trim(), error: lastLine }
  }
}
