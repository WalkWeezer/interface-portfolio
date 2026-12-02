# Interface Design Portfolio

A selection of interface design studies and front-end prototypes.

## 01 — Start screen

A task dashboard concept with a collapsible sidebar, category filters, search controls, and a responsive task list.

[Open the static prototype](./index.html)

![Start screen task dashboard](./screenshots/start-screen.png)

**Built with:** HTML, CSS, JavaScript. No build step or runtime dependencies are required.

The task list is static; task actions are not connected to a backend.

## 02 — EchoGrid gateway console

A desktop operator-console interface designed for the EchoGrid gateway. The same screen is shown in both supported themes.

### Dark theme

![EchoGrid gateway console in dark theme](./screenshots/echogrid-dark.png)

### Light theme

![EchoGrid gateway console in light theme](./screenshots/echogrid-light.png)

The theme can be switched from the application footer. These images show the interface only; gateway hardware is not connected in the screenshots.

## Local preview

Open `index.html` directly, or start a local static server:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

The EchoGrid images are static portfolio previews, not a runnable copy of the Tauri application.

## Rights

No reuse license is granted by this repository. Rights to each original project and asset remain with their respective owners.

`fonts/Roboto.ttf` is Roboto by Google Inc. (copyright 2011 Google Inc.) and is distributed under Apache-2.0; see [`fonts/Roboto-LICENSE.txt`](./fonts/Roboto-LICENSE.txt).
