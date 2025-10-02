import * as vscode from 'vscode';

export class ClaudeTerminalViewProvider implements vscode.WebviewViewProvider {
    public static readonly viewType = 'cc-terminal.claudeTerminalView';
    private _view?: vscode.WebviewView;
    private _terminal?: vscode.Terminal;

    constructor(private readonly _extensionUri: vscode.Uri) {}

    public resolveWebviewView(
        webviewView: vscode.WebviewView,
        context: vscode.WebviewViewResolveContext,
        _token: vscode.CancellationToken,
    ) {
        this._view = webviewView;

        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [this._extensionUri]
        };

        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

        // Create and show terminal when view is resolved
        this.createTerminal();

        // Handle cleanup
        webviewView.onDidDispose(() => {
            this._terminal?.dispose();
        });
    }

    private createTerminal() {
        // Close existing terminal if any
        if (this._terminal) {
            this._terminal.dispose();
        }

        // Create a new terminal running claude
        this._terminal = vscode.window.createTerminal({
            name: 'Claude Code',
            hideFromUser: false
        });

        // Show the terminal
        this._terminal.show();

        // Send the claude command
        this._terminal.sendText('claude');
    }

    private _getHtmlForWebview(webview: vscode.Webview) {
        return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Claude Terminal</title>
            <style>
                body {
                    padding: 10px;
                    color: var(--vscode-foreground);
                    font-family: var(--vscode-font-family);
                }
                .info {
                    margin-bottom: 10px;
                }
            </style>
        </head>
        <body>
            <div class="info">
                <p>Claude Code terminal is running in the terminal panel below.</p>
                <p>Use the integrated terminal to interact with Claude.</p>
            </div>
        </body>
        </html>`;
    }
}
