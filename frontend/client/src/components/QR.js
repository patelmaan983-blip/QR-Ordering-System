import React from "react";
import { QRCodeCanvas } from "qrcode.react";

function QR() {
  const tables = [1, 2, 3, 4, 5];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>QR Codes</h1>

      {tables.map(table => (
        <div key={table} style={{ margin: "20px" }}>
          <h3>Table {table}</h3>

          <QRCodeCanvas
            value={`http://192.168.56.1:3000/?table=${table}`}
            size={150}
          />

        </div>
      ))}
    </div>
  );
}

export default QR;