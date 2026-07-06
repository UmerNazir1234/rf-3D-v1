const mime = require('mime-types')

function filterPaid(templates){
    let newTemplates = templates?.map((item)=>{
        if(item.isPaid){
            return {...item, cv: null}
        }
        return item
    })
    return newTemplates
}

function extractFieldValues(obj, fieldName) {
    if (obj && typeof obj === "object") {
        if (Array.isArray(obj)) {
          for (let i = 0; i < obj.length; i++) {
            obj[i] = extractFieldValues(obj[i], fieldName);
          }
        } else {
          for (const key in obj) {
            if (key === fieldName) {
              obj[key] = Object.values(obj[key])
            } else {
              obj[key] = extractFieldValues(obj[key], fieldName);
            }
          }
        }
      }
      return obj;
}

function assignPositionsToProducts(products,positions) {
  // Create a map for quick access to positions by product ID
  const positionsMap = new Map();
  positions.forEach((position) => {
    positionsMap.set(position.id.toString(), position.position);
  });

  products = products.map((product) => {
    let newProduct = product;
    const productIdString = product._id.toString();
    
    const position = positionsMap.get(productIdString);
    newProduct.position = position || 1
    return newProduct;
  });


  return products;
}

function assignPositionsToFilters(collection) {
  // Create a map for quick access to positions by product ID
  const positionsMap = new Map();
  collection.filters_positions.forEach((position) => {
    positionsMap.set(position.id.toString(), position.position);
  });

  const newFilters = collection.filters.map((filter) => {
    const filterIdString = filter._id.toString();
    const position = positionsMap.get(filterIdString);
    return {
      ...filter, // Convert Mongoose document to plain JavaScript object
      position: position || 1, // Assign the position or a default value
    };
  }).sort((a,b)=>a.position - b.position);
  collection.filters = newFilters;
  return collection;
}

function sortByValue(arr) {
  // Use the Array.sort method with a custom comparator function
  arr.sort((a, b) => {
    // Convert both values to lowercase for case-insensitive sorting
    const valueA = a.value.toLowerCase();
    const valueB = b.value.toLowerCase();

    // Compare the values
    if (valueA < valueB) {
      return -1;
    } else if (valueA > valueB) {
      return 1;
    } else {
      return 0; // values are equal
    }
  });

  return arr;
}

function extractNumbers(str) {
  const match = str.match(/\d+$/);
  if (match) return parseInt(match[0], 10);
  return 0;
}

function extractUrls(data, validUrls = []) {
  if (Array.isArray(data)) {
      data.forEach(item => extractUrls(item, validUrls));
  } else if (typeof data === 'object' && data.url) {
      const url = data.url;
      if (!url.includes('#')) {
          validUrls.push(url);
      }
      if (Array.isArray(data.children)) {
        extractUrls(data.children, validUrls);
      }
  }

  return validUrls;
}

function getPhotoSizes(photos){
  const sizeCount = {};

  // Loop through each photo
  photos.forEach(photo => {
    const photoSize = photo.size; // Extract the size property

    // Check if size already exists in the object
    if (sizeCount[photoSize]) {
      // Increment count if size exists
      sizeCount[photoSize]++;
    } else {
      // Initialize count to 1 for new size
      sizeCount[photoSize] = 1;
    }
  });

  return sizeCount;
}


function decodeHtmlEntities(str){
  if(!str) return '';
  return str.replace(/&lt;/g, "<").replace(/&gt;/g, ">");
};

const docExtensions = [
  'pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'txt', 'rtf'
];

function getResourceTypeFromMime(mimeType) {
  if (!mimeType) return 'auto';

  const ext = mime.extension(mimeType);
  if (docExtensions.includes(ext)) return 'raw';

  return 'auto';
}


module.exports = {
    filterPaid,
    extractFieldValues,
    assignPositionsToProducts,
    assignPositionsToFilters,
    decodeHtmlEntities,
    sortByValue,
    extractNumbers,
    extractUrls,
    getPhotoSizes,
    getResourceTypeFromMime
}