"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pdfkit_1 = __importDefault(require("pdfkit"));
const fs_1 = __importDefault(require("fs"));
class PdfGenerator {
    generateSalePdf(sale) {
        const fileName = `pdfs/venda_${Date.now()}.pdf`;
        const doc = new pdfkit_1.default({
            size: [226, 800],
            margin: 10,
        });
        doc.pipe(fs_1.default.createWriteStream(fileName));
        doc.fontSize(14).text("TICKETHUB", {
            align: "center",
        });
        doc.text("================================", {
            align: "center",
        });
        doc.moveDown();
        doc.fontSize(10);
        doc.text(`Data: ${new Date().toLocaleString()}`);
        doc.moveDown();
        doc.text("CLIENTE");
        doc.text("--------------------------------");
        doc.text(`Nome: ${sale.getClient().getName()}`);
        doc.text(`CPF: ${sale.getClient().getCpf()}`);
        doc.text(`Idade: ${sale.getClient().getAge()}`);
        doc.moveDown();
        doc.text("ATENDENTE");
        doc.text("--------------------------------");
        doc.text(`Nome: ${sale.getEmployee().getName()}`);
        doc.text(`CPF: ${sale.getEmployee().getCpf()}`);
        doc.text(`Idade: ${sale.getEmployee().getAge()}`);
        doc.moveDown();
        doc.text("PASSAGENS");
        doc.text("--------------------------------");
        sale.getTickets().forEach((ticket, index) => {
            doc.text(`Ticket ${index + 1})`);
            doc.text(`Origem: ${ticket.getOrigin()}`);
            doc.text(`Destino: ${ticket.getDestination()}`);
            doc.text(`Transporte: ${ticket.getTransport().getModel()}`);
            doc.text(`Assento: ${ticket.getSeatNumber()}`);
            doc.text(`Valor: R$ ${ticket.getPrice().toFixed(2)}`);
            doc.text("--------------------------------");
        });
        doc.moveDown();
        doc.fontSize(12);
        doc.text(`TOTAL: R$ ${sale.getSalePrice().toFixed(2)}`, {
            align: "center",
        });
        doc.moveDown();
        doc.fontSize(10);
        doc.text("Obrigado pela preferência!", {
            align: "center",
        });
        doc.end();
        console.log(`PDF gerado: ${fileName}`);
    }
}
exports.default = PdfGenerator;
//# sourceMappingURL=PdfGenerator.js.map