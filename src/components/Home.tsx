import Drawer from "@mui/material/Drawer";
import { useSearchParams } from "react-router-dom";
import Editor from "./Editor";
import Header from "./Header";
import { useState } from "react";
import FilesBar from "./FilesBar";
import Terminal from "./Terminal";


export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const path = searchParams.get('path') || '.';
  const file = searchParams.get('file') || '';
  const language = searchParams.get('language') || 'typescript';
  const [drawerLeftOpen, setDrawerLeftOpen] = useState(false);
  const [unsavedChanges, setUnsavedChanges] = useState('');
  const [terminalOpen, setTerminalOpen] = useState(false);
  return (
    <div
      style={{
        paddingTop: 48,
      }}
    >
      <Header
        file={file}
        onLeftMenuClick={() => {setDrawerLeftOpen(true)}}
        onRightMenuClick={() => {setDrawerLeftOpen(true)}}
        showSaveButton={!!unsavedChanges}
        editor={unsavedChanges}
        path={path}
        onSave={() => {
          setUnsavedChanges('');
        }}
        toggleTerminal={() => {setTerminalOpen(!terminalOpen)}}
      />
      <Drawer open={drawerLeftOpen} onClose={() => {setDrawerLeftOpen(false)}}>
        <FilesBar path={path} onFileClick={(path: string) => {
          setSearchParams({ file: path });
        }} />
      </Drawer>
      <Drawer 
        open={terminalOpen} 
        onClose={() => {setTerminalOpen(false)}} 
        anchor="bottom"
      >
        <Terminal />
      </Drawer>
      {file && <Editor file={file} language={language} onChange={setUnsavedChanges} />}
    </div>
  )
}