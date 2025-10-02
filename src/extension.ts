// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";

let claudeTerminal: vscode.Terminal | undefined;

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  console.log('Congratulations, your extension "cc-terminal" is now active!');

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  const disposable = vscode.commands.registerCommand(
    "cc-terminal.helloWorld",
    () => {
      // The code you place here will be executed every time your command is executed
      // Display a message box to the user
      vscode.window.showInformationMessage(
        "Hello World from Claude Code Terminal!"
      );
    }
  );

  const openClaudeCommand = vscode.commands.registerCommand(
    "cc-terminal.openClaude",
    () => {
      // Check if terminal exists and is still open
      if (!claudeTerminal) {
        claudeTerminal = vscode.window.createTerminal({
          name: "Claude Code",
          location: {
            viewColumn: vscode.ViewColumn.Beside,
            preserveFocus: false
          },
          iconPath: vscode.Uri.joinPath(context.extensionUri, 'icons', 'claude.svg'),
        });
      }

      claudeTerminal.show();
      claudeTerminal.sendText("claude");
    }
  );

  // Clean up terminal reference when it's closed
  context.subscriptions.push(
    vscode.window.onDidCloseTerminal((terminal) => {
      if (terminal === claudeTerminal) {
        claudeTerminal = undefined;
      }
    })
  );

  context.subscriptions.push(disposable, openClaudeCommand);
}

// This method is called when your extension is deactivated
export function deactivate() {}
