export function getFileSize(fileSizeInBytes: number) {
	const sizeInKB = fileSizeInBytes / 1024;
	const sizeInMB = sizeInKB / 1024;
	const sizeInGB = sizeInMB / 1024;

	// Determine the size unit
	let size;
	let unit;
	if (fileSizeInBytes < 1024) {
		size = fileSizeInBytes;
		unit = 'B';
	} else if (sizeInKB < 1024) {
		size = sizeInKB.toFixed();
		unit = 'KB';
	} else if (sizeInMB < 1024) {
		size = sizeInMB.toFixed();
		unit = 'MB';
	} else {
		size = sizeInGB.toFixed();
		unit = 'GB';
	}

	return size + ' ' + unit;
}
