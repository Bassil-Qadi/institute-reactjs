export const downloadCSV = (table: any, fileName: string) => {
    const headers = table.getHeaderGroups()[0].headers.map((header: any) => header.column.columnDef.header);
    
    const rows = table.getRowModel().rows.map((row: any) => {
        return row.getAllCells().map((cell: any) => {
            const value = cell.getValue();
            // Handle different types of data
            if (value instanceof Date) {
                return value.toISOString();
            }
            // Handle objects or arrays if needed
            if (typeof value === 'object' && value !== null) {
                return JSON.stringify(value);
            }
            return escapeCsvValue(value);
        });
    });

    const csvContent = [
        headers.join(','),
        ...rows.map((row: any) => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${fileName}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

const escapeCsvValue = (value: any): string => {
    if (value === null || value === undefined) {
        return '';
    }
    
    // Convert to string
    const stringValue = String(value);
    
    // Check if value needs to be escaped
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
        // Escape quotes by doubling them and wrap in quotes
        return `"${stringValue.replace(/"/g, '""')}"`;
    }
    
    return stringValue;
};