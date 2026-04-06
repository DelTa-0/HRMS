import type { IAttendence } from '../../pages/Attendence/Attendence';

interface DownloadCSVProps {
  data: IAttendence[];
  fileName: string;
}

const DownloadCSV = ({ data, fileName }: DownloadCSVProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const convertToCSV = (objArray: IAttendence[]) => {
    const result: string[][] = [];
    const rows = document.querySelectorAll("table tr");

    // Parse table rows including headers
    for (let i = 0; i < rows.length; i++) {
      const row: string[] = [];
      const cols = rows[i].querySelectorAll("td, th");
      for (let j = 0; j < cols.length; j++) {
        row.push((cols[j] as HTMLElement).innerText);
      }
      result.push(row);
    }

    // Convert to CSV format
    let csv = '';
    result.forEach((row) => {
      csv += row.map(cell => `"${cell}"`).join(',') + '\r\n';
    });

    return csv;
  };

  const downloadCSV = () => {
    const csvData = new Blob([convertToCSV(data)], { type: 'text/csv;charset=utf-8;' });
    const csvURL = URL.createObjectURL(csvData);
    const link = document.createElement('a');
    link.href = csvURL;
    link.download = `${fileName}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <button onClick={downloadCSV}>Download CSV</button>
  );
};

export default DownloadCSV;