import Accordion from "@mui/material/Accordion";
import { useLs } from "../hooks/fs";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import { useState } from "react";
import FileList from "./FileList";


export default function Tree({
  path,
  onFileClick,
  createFile = false,
  onCloseCreateFile = () => {},
  onCreateFile = () => {}
}: {
  path: string,
  onFileClick: (path: string) => void,
  createFile?: boolean,
  onCloseCreateFile?: () => void,
  onCreateFile?: (name: string) => void
}) {
  const { data, isLoading, error } = useLs(path);
  const [expanded, setExpanded] = useState<Array<string>>([]);
  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded((prev) => isExpanded ? [...prev, panel] : prev.filter((item) => item !== panel));
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data) return <div>No data</div>;
  
  return (
    <div>
      {data.directories.map((directory) => (
      <Accordion
        expanded={expanded.includes(directory)}
        onChange={handleChange(directory)}
        key={directory}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls={`${directory}-content`}
          id={`${directory}-header`}
          
        >
          <Typography component="span"><FolderOpenIcon />{directory}</Typography>
        </AccordionSummary>
        <AccordionDetails>
        {expanded.includes(directory) && (<Tree path={`${path}/${directory}`} onFileClick={onFileClick} />)}
        </AccordionDetails>
      </Accordion>
      ))}
      <FileList
        files={data.files}
        path={path}
        onFileClick={onFileClick}
        createFile={createFile}
        onCloseCreateFile={onCloseCreateFile}
        onCreateFile={onCreateFile}
      />
      
    </div>
  )
}