import { CNavItem } from "@coreui/react";
import { format, isToday, isYesterday, formatDistanceToNowStrict } from "date-fns";
import set from 'lodash/set'
import get from 'lodash/get'

export const  htmlDecode = function(input) {
    const textArea = document.createElement("textarea");
    textArea.innerHTML = input;
    return textArea.value;
}
export const htmlEncode = function(input) {
    const textArea = document.createElement("textarea");
    textArea.innerText = input;
    return textArea.innerHTML.split("<br>").join("\n");
}

export function getItemSchema(schema,isSection,type,sectionType){
    if(isSection === 'true'){
        const section = schema.find((section)=>section.type === type)
        return section.settings;
    }else{
        const section = schema.find((section)=>section.type === sectionType)
        const block = section.blocks.find((block)=>block.type === type)
        return block.settings;
    }
}

export function getItemSettings(settings,isSection,type,sectionType,id){
    if(isSection === 'true'){
        return settings.sections[type].settings;
    }else{
        return settings.sections[sectionType].blocks[id].settings;
    }
}


export function changeSettingsField(settings,isSection,id,value,type,sectionType,blockId){
    if(isSection === 'true'){
        settings.sections[type].settings[id] = value;
        return settings;
    }else{
        settings.sections[sectionType].blocks[blockId].settings[id] = value;
        return settings;
    }
}

export function getSectionBlocks(blocks,settingBlocks,sectionType){
    let items = []
    Object.entries(settingBlocks).forEach(([id,body])=>{
        let block = blocks.find((block)=>block.type === body.type);
        if(!block) return items;
        items.push({
            component: CNavItem,
            id,
            name: block.name,
            type: block.type,
            sectionType,
            isSection:false,
            to:'#',

        })
    })
    return items;
}

export function flattenObject(ob) {
    var toReturn = {};
  
    for (var i in ob) {
      if (!ob.hasOwnProperty(i)) continue;
  
      if (typeof ob[i] == "object" && ob[i] !== null) {
        var flatObject = flattenObject(ob[i]);
        for (var x in flatObject) {
          if (!flatObject.hasOwnProperty(x)) continue;
  
          toReturn[i + "." + x] = flatObject[x];
        }
      } else {
        toReturn[i] = ob[i];
      }
    }
    return toReturn;
}

export function getDeffirentialObject(initialVal,values){
    const flattened = flattenObject(initialVal)
    //only get the modified values to not accidentally edit old ones.
    let resultObject = {}
    Object.entries(flattened)?.map(entry => {
    const [key, oldVal] = entry;
    const newVal = get(values, key)
    if (newVal !== oldVal) {
        set(resultObject, key, newVal)
    }
    })
    return resultObject
}


export function bytesToKilobytes(bytes) {
    return bytes / 1024;
}

export function getSepratedPhotos(photos){
    const separatedPhotos = photos.reduce((result, photo) => {
        const size = photo.size;
        if (!result[size]) {
          result[size] = [];
        }
        result[size].push(photo);
        return result;
    }, {});
    return separatedPhotos;
}  

export function getSourceName(value){
    switch (value) {
        case 'tags':
            return 'Tags'
        case 'vendor':
            return 'Vendor'
        case 'type':
            return 'Product Type'
        case 'availability':
            return 'Availability'
        case 'collection':
            return 'Collection'
        default:
            return value
    }
}

export function formatDateTime(date){
    const options = { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hour12: true };
    return new Date(date).toLocaleDateString(undefined,options)
}

export const formatDate = (date) => {
  if(!date) return '-';
  const createdAt = new Date(date);

  if (isToday(createdAt)) {
    return `Today at ${format(createdAt, "h:mm a")}`;
  }

  if (isYesterday(createdAt)) {
    return `Yesterday at ${format(createdAt, "h:mm a")}`;
  }

  if (formatDistanceToNowStrict(createdAt, { unit: "day" }) < 7) {
    return `${format(createdAt, "EEEE")} at ${format(createdAt, "h:mm a")}`;
  }

  const isThisYear = new Date().getFullYear() === createdAt.getFullYear();
  return isThisYear
    ? `${format(createdAt, "d MMM")} at ${format(createdAt, "h:mm a")}`
    : format(createdAt, "d MMM yyyy");
};

export function isoToCustomFormat(isoDate) {
    console.log("Date",isoDate)
    const date = new Date(isoDate);
    return format(date, "yyyy-MM-dd'T'HH:mm");
}

export function customFormatToIso(customDate) {
    const date = new Date(customDate);
    return date.toISOString();
}


export function convertLength(value, unit) {
    if (unit.toLowerCase() === "cm") {
        // Convert from centimeters to inches
        return (value / 2.54).toFixed(1);
    } else if (unit.toLowerCase() === "in") {
        // Convert from inches to centimeters
        return value * 2.54;
    } else {
        // Handle invalid unit
        return "Invalid unit. Please use 'cm' or 'in'.";
    }
}

export function getUniqueCities(cities){
    const uniqueCities = cities.reduce((cities, item) => {
        // Check if the item has a city property
        if (item.city) {
            // Check if the city is already present in the cities array
            const cityIndex = cities.findIndex(city => city.value === item.city);
            if (cityIndex === -1) {
                // If not, add it to the array
                cities.push({ value: item.city, label: item.city });
            }
        }
        return cities;
    }, []);
    
    return uniqueCities;
}

export function getOrderType(type){
    switch (type) {
        case 'document':
            return 'Documents Printing';
        case 'passportSize':
            return 'Passport Size Photos';
        case 'photoPrinting':
            return 'Photos Printing';
        case 'photoRetouching':
            return 'Photo Retouching';
        case 'FoamBoardPanels':
            return 'Foam Board Panels Printing';
        case 'StickerPrintings':
            return 'Stickers Printing'
        case 'CertificatePrintings':
            return 'Certificates Printing';
        case 'BusinessCardPrintings':
            return 'Business Cards Printing';
        case 'CanvasPrintings':
            return 'Canvas Printing';
        case 'template':
            return 'CV Templates';
        case 'store':
            return 'E-Commerce Store';
        default:
            return '-';
    }
}

export function formatFileName(filename){
    let dotIndex = filename.lastIndexOf('.');
    let name = filename.substring(0, dotIndex);
    let ext = filename.substring(dotIndex);
    name = name.replace(/%22/g, '');
    name = name.replace(/\"/g, "-");
    name = name.replace(/\s/g, "");
    name = name.replace(/\./g, "-");
    return name + ext;
}

export function formatFolderName(name){
    let foldername = name.replace(/%22/g, '');
    foldername = foldername.replace(/\"/g, "-");
    foldername = foldername.replace(/\s/g, "");
    foldername = foldername.replace(/\./g, "-");
    return foldername;
}

export function getOrderLink(id,type){
    switch (type) {
        case 'document':
            return '/orders/documentPrintings/'+id;
        case 'passportSize':
            return '/orders/passportSizePhotos/'+id;
        case 'photoPrinting':
            return '/orders/photoPrintings/'+id;
        case 'FoamBoardPanels':
            return '/orders/foamBoardPanels/'+id;
        case 'StickerPrintings':
            return '/orders/stickersPrintings/'+id;
        case 'CertificatePrintings':
            return '/orders/certificatesPrintings/'+id;
        case 'BusinessCardPrintings':
            return '/orders/businessCardsPrintings/'+id;
        case 'CanvasPrintings':
            return '/orders/canvasPrintings/'+id;
        case 'photoRetouching':
            return '/orders/retouchings/'+id;
        case 'template':
            return '/orders/templates/'+id;
        case 'store':
            return '/orders/store/'+id;
        default:
            return '#'
    }
  }