import React, { useEffect, useRef } from 'react';
import { Terminal as XTerm } from '@xterm/xterm';
import '@xterm/xterm/css/xterm.css';

interface TerminalProps {
  className?: string;
}

const Terminal: React.FC<TerminalProps> = ({ className }) => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<XTerm | null>(null);
  const commandBufferRef = useRef<string>('');

  useEffect(() => {
    if (!terminalRef.current) return;

    // Initialize xterm.js terminal
    const terminal = new XTerm({
      cursorBlink: true,
      theme: {
        background: '#1e1e1e',
        foreground: '#ffffff',
        cursor: '#ffffff',
      },
      fontSize: 14,
      fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
      lineHeight: 1.2,
      scrollback: 1000,
      convertEol: true,
    });

    xtermRef.current = terminal;
    terminal.open(terminalRef.current);

    // Write welcome message
    terminal.writeln('Terminal connected. Type commands and press Enter to execute.');
    terminal.write('$ ');

    // Handle terminal input
    terminal.onData((data) => {
      const code = data.charCodeAt(0);
      
      // Handle Enter key
      if (code === 13) {
        terminal.write('\r\n');
        
        if (commandBufferRef.current.trim()) {
          executeCommand(commandBufferRef.current.trim());
        } else {
          terminal.write('$ ');
        }
        
        commandBufferRef.current = '';
      }
      // Handle Backspace
      else if (code === 127) {
        if (commandBufferRef.current.length > 0) {
          commandBufferRef.current = commandBufferRef.current.slice(0, -1);
          terminal.write('\b \b');
        }
      }
      // Handle other printable characters
      else if (code >= 32) {
        commandBufferRef.current += data;
        terminal.write(data);
      }
    });

    // Cleanup function
    return () => {
      terminal.dispose();
    };
  }, []);

  const executeCommand = async (command: string) => {
    if (!xtermRef.current) return;

    try {
      // Show that command is being executed
      // xtermRef.current.write(`\r\nExecuting: ${command}\r\n`);

      const response = await fetch('http://192.168.1.18:3000/cmds/cmd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ cmd: command }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.text();
      
      // Display the result
      if (result) {
        // Write the result as text, ensuring proper line endings
        xtermRef.current.write(result);
        // Add a newline if the result doesn't end with one
        if (!result.endsWith('\n') && !result.endsWith('\r\n')) {
          xtermRef.current.write('\r\n');
        }
      }
      
      xtermRef.current.write('$ ');
    } catch (error) {
      xtermRef.current.write(`\r\nError: ${error instanceof Error ? error.message : 'Unknown error'}\r\n$ `);
    }
  };

  return (
    <div 
      ref={terminalRef} 
      className={className}
      style={{ 
        width: '100%', 
        height: '100%',
        minHeight: '400px'
      }} 
    />
  );
};

export default Terminal;
