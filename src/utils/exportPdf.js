import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportSalesReport = (stats) => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("HariOm Dosa - Sales Report", 14, 20);

    doc.setFontSize(11);
    doc.text(
        "Generated : " + new Date().toLocaleString(),
        14,
        30
    );

    autoTable(doc, {

        startY: 40,

        head: [["Report", "Value"]],

        body: [

            ["Total Orders", stats.totalOrders],

            ["Completed Orders", stats.completedOrders],

            ["Total Sales", "₹ " + stats.totalSales],

            ["Average Order Value", "₹ " + stats.averageOrderValue]

        ]

    });

    doc.save("Sales_Report.pdf");

};