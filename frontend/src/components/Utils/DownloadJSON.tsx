import React from 'react';
import type { IAttendence } from '../../pages/Attendence/Attendence';

const DownloadJSON = ({ data, fileName }: { data: IAttendence; fileName: string }) => {
  const downloadJSON = () => {
    const jsonData = new Blob([JSON.stringify(data)], { type: 'application/json' });
    const jsonURL = URL.createObjectURL(jsonData);
    const link = document.createElement('a');
    link.href = jsonURL;
    link.download = `${fileName}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button onClick={downloadJSON}>Download JSON</button>
  );
}

export default DownloadJSON;