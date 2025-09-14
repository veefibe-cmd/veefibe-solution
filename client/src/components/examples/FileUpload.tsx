import { FileUpload } from '../FileUpload';

export default function FileUploadExample() {
  return (
    <div className="p-4 max-w-md">
      <FileUpload 
        onFileSelect={(file) => console.log('File selected:', file?.name)} 
      />
    </div>
  );
}