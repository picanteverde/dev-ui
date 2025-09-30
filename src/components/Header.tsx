import AppBar from "@mui/material/AppBar";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import MenuIcon from '@mui/icons-material/Menu';
import SaveIcon from '@mui/icons-material/Save';
import TerminalIcon from '@mui/icons-material/Terminal';
import { useCreateFile } from "../hooks/fs";
import { useQueryClient } from "@tanstack/react-query";

export default function Header({
  path = '',
  file = '',
  onLeftMenuClick,
  onRightMenuClick,
  showSaveButton = false,
  editor = '',
  onSave = () => {},
  toggleTerminal = () => {}
  }: {
    path: string,
    file: string,
    onLeftMenuClick: () => void
    onRightMenuClick: () => void
    showSaveButton: boolean
    editor: string
    onSave: () => void
    toggleTerminal: () => void
  }) {
    const queryClient = useQueryClient();
    const { write } = useCreateFile(() => {
      queryClient.invalidateQueries({ queryKey: ['read', path] })
    });
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        backdropFilter: 'blur(24px)',
        height: 48,
        minHeight: 48,
      }}
    > 
      <Toolbar
        variant="dense"
      >
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2 }}
          onClick={onLeftMenuClick}
        >
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>DevUI{file && ` - [${file}]`}</Typography>
        <div >
          {showSaveButton && (
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => {
                write({ path: path + '/' + file, content: editor });
                onSave();
              }}
            >
              <SaveIcon />
            </IconButton>
          )}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleTerminal}
          >
            <TerminalIcon />
          </IconButton>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={onRightMenuClick}
          >
            <MenuIcon />
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  )
}