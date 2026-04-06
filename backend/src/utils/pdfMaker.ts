import { Request, Response } from "express";
import PDFDocument from "pdfkit";
import fs from "fs";
import { IAttendence } from "../modules/attendence/attendence.type";

async function makePdf(res: Response, data: IAttendence[]) {
  const doc = new PDFDocument({ margin: 40 });
  doc.fontSize(25).text("Attendance Report", { align: "center" });
  doc.moveDown(1.5);

  doc.font("Courier-Bold");
  doc.fontSize(11);

  const colWidths = [4, 8, 12, 10, 10, 10, 18];
  const header = [
    "No.".padEnd(colWidths[0]),
    "UID".padEnd(colWidths[1]),
    "Date".padEnd(colWidths[2]),
    "Name".padEnd(colWidths[3]),
    "Presence".padEnd(colWidths[4]),
    "Type".padEnd(colWidths[5]),
    "Desc".padEnd(colWidths[6]),
  ].join(" ");
  doc.text(header);
  doc.moveDown(0.1);
  doc.font("Courier").fontSize(10);
  doc.text("-".repeat(header.length));

  data.forEach((item, index) => {
    let name = (
      (item.user?.firstName || "") +
      " " +
      (item.user?.lastName || "")
    ).trim();
    if (name.length > colWidths[3])
      name = name.slice(0, colWidths[3] - 1) + ".";
    let desc = String(item.description ?? "-");
    if (desc.length > colWidths[6])
      desc = desc.slice(0, colWidths[6] - 1) + ".";
    const row = [
      String(index + 1).padEnd(colWidths[0]),
      String(item.userId ?? "-").padEnd(colWidths[1]),
      (item.attendenceDate
        ? new Date(item.attendenceDate).toISOString().slice(0, 10)
        : "-"
      ).padEnd(colWidths[2]),
      name.padEnd(colWidths[3]),
      String(item.presence ?? "-").padEnd(colWidths[4]),
      String(item.presenceType ?? "-").padEnd(colWidths[5]),
      desc.padEnd(colWidths[6]),
    ].join(" ");
    doc.text(row, { lineGap: 1 });
  });

  const timestamp = new Date().toISOString().replace(/[-:.TZ]/g, "");
  const pdfFileName = `attendance_${timestamp}.pdf`;
  const pdfFilePath = `reports/${pdfFileName}`;
  const stream = doc.pipe(fs.createWriteStream(pdfFilePath));
  stream.on("finish", () => {
    const pdfFile = fs.readFileSync(pdfFilePath);
    res.contentType("application/pdf");
    // fs.unlinkSync(pdfFilePath);
    return res.send(pdfFile);
  });
  doc.end();
}

export default makePdf;
