import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import FileIcon from '@mui/icons-material/InsertDriveFile';
import ListItem from "@mui/material/ListItem";
import NewFile from "./NewFile";

export default function FileList(
  {
    files,
    path,
    onFileClick,
    createFile = false,
    onCloseCreateFile = () => {},
    onCreateFile = () => {}
  }:
  {
    files: Array<string>,
    path: string,
    onFileClick: (path: string) => void
    createFile?: boolean,
    onCloseCreateFile?: () => void
    onCreateFile?: (name: string) => void
  }
) {
  return (
    <List>
      {createFile && (
        <ListItem>
          <NewFile onCreateFile={onCreateFile} onCloseCreateFile={onCloseCreateFile} />
        </ListItem>
      )}
        {files.map((file) => (
          <ListItemButton key={file} onClick={() => onFileClick(path + '/' + file)}>
            <ListItemIcon>
              <FileIcon />
            </ListItemIcon>
            <ListItemText primary={file} />
          </ListItemButton>
        ))}
      </List>
  )
}