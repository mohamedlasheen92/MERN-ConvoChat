import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: 'oygpafth',
  api_key: '784547146175716',
  api_secret: '<your_api_secret>'
});

export default cloudinary;