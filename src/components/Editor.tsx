import MonacoEditor from '@monaco-editor/react';
import { useReadFile } from '../hooks/fs';

export default function Editor(
  {
    file,
    language = 'javascript',
    onChange = () => {}
  }:{
    file: string,
    language?: string,
    onChange?: (file: string) => void
}) {
  const { data, isLoading, error } = useReadFile(file);
  

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div
      style={{
        width: '100vw',
      }}
    >
      <MonacoEditor
        height="100vh"
        theme="vs-dark"
        language={language}
        value={data?.toString() || ''}
        onChange={(value) => {
          onChange(value || '');
        }}
      />
    </div>
  );
}