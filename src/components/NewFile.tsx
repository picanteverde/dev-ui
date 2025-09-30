import TextField from "@mui/material/TextField"
import { useState } from "react"

export default function NewFile({
  onCreateFile = () => {},
  onCloseCreateFile = () => {}
} : {
  onCreateFile: (name: string) => void,
  onCloseCreateFile: () => void
}) {
  const [name, setName] = useState('')
  return (
    <TextField
      id="outlined-basic"
      label="Outlined"
      variant="outlined"
      value={name}
      onChange={(e) => setName(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          onCreateFile(name)
          onCloseCreateFile()
        }
        if (e.key === 'Escape') {
          onCloseCreateFile()
        }
      }}
    />
  )
}