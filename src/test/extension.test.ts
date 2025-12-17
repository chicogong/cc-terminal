import * as assert from 'assert';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
// import * as myExtension from '../../extension';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	// Activate extension before running tests
	suiteSetup(async () => {
		const ext = vscode.extensions.getExtension('cc-terminal.cc-terminal');
		if (ext && !ext.isActive) {
			await ext.activate();
		}
		// Give commands time to register
		await new Promise(resolve => setTimeout(resolve, 100));
	});

	test('Should have default command configuration', () => {
		const config = vscode.workspace.getConfiguration('cc-terminal');
		const defaultCommand = config.inspect<string>('command')?.defaultValue;
		assert.strictEqual(defaultCommand, 'claude');
	});

	test('Should read command from configuration', () => {
		const config = vscode.workspace.getConfiguration('cc-terminal');
		const command = config.get<string>('command', 'claude');
		assert.ok(command, 'Command should be defined');
		assert.strictEqual(typeof command, 'string');
	});

	test('Should register openClaude command', async () => {
		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes('cc-terminal.openClaude'), 'openClaude command should be registered');
	});

	test('Should register helloWorld command', async () => {
		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes('cc-terminal.helloWorld'), 'helloWorld command should be registered');
	});
});
