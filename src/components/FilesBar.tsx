import Toolbar from "@mui/material/Toolbar";
import Tree from "./Tree";
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import IconButton from "@mui/material/IconButton";
import { useCreateFile } from "../hooks/fs";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

export default function Files({ path, onFileClick }: { path: string, onFileClick: (path: string) => void }) {
  const queryClient = useQueryClient();
  const { write } = useCreateFile(() => {
    queryClient.invalidateQueries({ queryKey: ['ls', path] })
  });
  const [createFile, setCreateFile] = useState(false);
  return (
    <div>
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2 }}
          onClick={() => {
            setCreateFile(true);
          }}
        >
          <NoteAddIcon />
        </IconButton>
      </Toolbar>
      <Tree
        path={path}
        onFileClick={onFileClick}
        createFile={createFile}
        onCloseCreateFile={() => setCreateFile(false)}
        onCreateFile={(name) => {
          write({ path: path + '/' + name, content: '' });
          setCreateFile(false);
        }}
      />
    </div>
  )
}