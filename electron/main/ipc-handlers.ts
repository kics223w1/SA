/**
 * IPC Handlers
 * Registers core IPC handlers for main-renderer communication
 */
import { ipcMain, BrowserWindow, shell, dialog, app } from 'electron';
import { logger } from '../utils/logger';

export function registerIpcHandlers(mainWindow: BrowserWindow): void {
  registerWindowHandlers(mainWindow);
  registerAppHandlers();
  registerShellHandlers();
  registerDialogHandlers();
}

/**
 * Window control handlers
 */
function registerWindowHandlers(mainWindow: BrowserWindow): void {
  ipcMain.on('window:minimize', () => {
    mainWindow.minimize();
  });

  ipcMain.on('window:maximize', () => {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  });

  ipcMain.on('window:close', () => {
    mainWindow.close();
  });

  ipcMain.handle('window:isMaximized', () => {
    return mainWindow.isMaximized();
  });
}

/**
 * App handlers
 */
function registerAppHandlers(): void {
  ipcMain.handle('app:getVersion', () => {
    return app.getVersion();
  });

  ipcMain.handle('app:getPath', (_, name: Parameters<typeof app.getPath>[0]) => {
    return app.getPath(name);
  });

  ipcMain.on('app:relaunch', () => {
    app.relaunch();
    app.exit(0);
  });

  ipcMain.on('app:quit', () => {
    app.quit();
  });
}

/**
 * Shell handlers for opening external links/files
 */
function registerShellHandlers(): void {
  ipcMain.handle('shell:openExternal', async (_, url: string) => {
    try {
      await shell.openExternal(url);
      return { success: true };
    } catch (error) {
      logger.error('Failed to open external URL:', error);
      return { success: false, error: String(error) };
    }
  });

  ipcMain.handle('shell:openPath', async (_, path: string) => {
    try {
      const result = await shell.openPath(path);
      return { success: !result, error: result };
    } catch (error) {
      logger.error('Failed to open path:', error);
      return { success: false, error: String(error) };
    }
  });

  ipcMain.handle('shell:showItemInFolder', (_, path: string) => {
    try {
      shell.showItemInFolder(path);
      return { success: true };
    } catch (error) {
      logger.error('Failed to show item in folder:', error);
      return { success: false, error: String(error) };
    }
  });
}

/**
 * Dialog handlers
 */
function registerDialogHandlers(): void {
  ipcMain.handle('dialog:showOpenDialog', async (event, options) => {
    const window = BrowserWindow.fromWebContents(event.sender);
    if (!window) return { canceled: true, filePaths: [] };
    
    return await dialog.showOpenDialog(window, options);
  });

  ipcMain.handle('dialog:showSaveDialog', async (event, options) => {
    const window = BrowserWindow.fromWebContents(event.sender);
    if (!window) return { canceled: true, filePath: '' };
    
    return await dialog.showSaveDialog(window, options);
  });

  ipcMain.handle('dialog:showMessageBox', async (event, options) => {
    const window = BrowserWindow.fromWebContents(event.sender);
    if (!window) return { response: -1 };
    
    return await dialog.showMessageBox(window, options);
  });
}
