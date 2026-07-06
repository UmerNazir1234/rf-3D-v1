/* eslint-disable prettier/prettier */
const htmlConfirmationFormates = {
  passportOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>
  
  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received your order for "Soft Copy By Email & Hard Copy Delivery" service of passport size photos. <br/><br/>

  <strong> Soft Copy Email: </strong> Will be sent before 11:30 pm same day. <br/><br/>
  <strong> Expected Hard Copy Delivery Time: </strong> Same day, between 8:30 p.m. to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 p.m. <br/><br/>
  Once you fill the form and pay online, you don't have wait home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
   <br/><br/>
   Moreover, we 100% guarantee (with money-back promise) that the edited/printed photo will be accepted by the Embassy to whom you are submitting the passport size photo.
  
  <br/><br/>
<u><strong> Your Provided Information:</strong> </u>
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">

  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
  </tr>

  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Number Of People</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{numberOfPeople}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Per Person Photos</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{perPersonPhotos}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Purpose</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{purpose}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Size</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{size}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Background Color</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{bgColor}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>

</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
  passportOrder2: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

<p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

Thank you for the order. We received your order for "Soft Copy By Email" service of passport size photos. <br/><br/>

<strong> Soft Copy Email:</strong> Will be sent before 11:30 pm same day. 
<br/>
<p>Moreover, we 100% guarantee (with money-back promise) that the edited photo will be accepted by the Embassy to whom you are submitting the passport size photo.
</p>
 <br/><br/>

<u><strong> Your Provided Information:</strong> </u>
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">

<tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
</tr>

<tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Number Of People</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{numberOfPeople}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Purpose</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{purpose}</td>
</tr>



<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>
</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
  printOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

<p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

Thank you for the order. We received all your information. <br/><br/>

  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
Once you fill the form and pay online, you don't have to be waiting home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
<br/><br/>

<strong> Your Provided Information:</strong> 
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
<tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>
</table>
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,

foamBoardPanelOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received all your information. <br/><br/>

  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
  Once you fill the form and pay online, you don't have to be waiting home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
  <br/><br/>

  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,
stickersPrintingOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received all your information. <br/><br/>

  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
  Once you fill the form and pay online, you don't have to be waiting home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
  <br/><br/>

  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,

certificatesPrintingOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received all your information. <br/><br/>

  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
  Once you fill the form and pay online, you don't have to be waiting home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
  <br/><br/>

  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,

businessCardsPrintingOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received all your information. <br/><br/>

  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
  Once you fill the form and pay online, you don't have to be waiting home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
  <br/><br/>

  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,

canvasPrintingOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received all your information. <br/><br/>

  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
  Once you fill the form and pay online, you don't have to be waiting home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
  <br/><br/>

  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,

  retouchingOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

<p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

Thank you for the order. We received all your information. <br/><br/>


The time of completion varies depending on the number of photos to be retouched. However, be informed, that within 72 hours we intend to complete all your photos. 

 <br/><br/>
<br/><br/>
<strong> Your Provided Information:</strong> 
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
<tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Country</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{country}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Return File Format</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{returnFileFormat}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>
</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,

  reservation: `
  
<p> Dear Sir/Mam,  </p>  

Thank you for contacting us. <br/>

We will get back to soon via email or a direct call. <br/><br/>


<strong> Your Provided Information:</strong> 
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
<tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{name}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Message</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{message}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
</tr>
</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
  documentOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thank you for the order. We received your order for "Documents Printing" service. <br/><br/>
  
  <strong> Expected Delivery Time:</strong>
  <ul>
    <li><strong>Dubai: </strong>Same day, Between 8:30 pm to 11:30 pm (except Saturdays), assuming you have placed the order before 8:00 pm</li>
    <li><strong>Rest of UAE: </strong>Next day, Between 11:00 am to 11:00 pm following the delivery instructions and cut off times mentioned on the website</li>
  </ul>
   Once you fill the form and pay online, you don't have wait home for your order or stay awake, you can enjoy your evening or go to bed and we will have the order at your doorstep and a WhatsApp message will be sent to you to confirm that the order has been delivered at your door.
  <br/><br/>
  <u><strong> Your Provided Information:</strong> </u>
  <br/><br/>
  
  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table> 
  <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,
storeOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

<p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

Thank you for the order. We received all your information. <br/><br/>

<strong> Your Provided Information:</strong> 
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
<tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Apartment</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{apartment}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Delivery Charges</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{deliveryCharges}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>
</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,

templateOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-confirmation_k8nn9c.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <img style="width: 100%" src="{feedback}" />
  <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
`,
};

const htmlFulfillmentFormates = {
  passportOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>
  
  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thanks once again for choosing Ozelu. Your order for passport size photos with the below information have been delivered.
  <br/><br/>
  We would love to hear your feedback about your experience.

  <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
  <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
     <tbody>
     <tr style="margin-bottom: 1rem">
          <td style="text-align: right;">
            <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                <h5 style="margin: 0.2em auto;">Bad</h5>
              </a>
          </td>
          <td style="text-align: center;">
              <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                <h5 style="margin: 0.2em auto;">Okay</h5>
              </a>
          </td>
          <td style="text-align: left;">
              <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                <h5 style="margin: 0.2em auto;">Good</h5>
              </a>
          </td>
      </tr>
     </tbody>
   </table>
</div>

  <br/><br/>
<u><strong> Your Provided Information:</strong> </u>
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">

  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
  </tr>

  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Number Of People</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{numberOfPeople}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Per Person Photos</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{perPersonPhotos}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Purpose</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{purpose}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Size</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{size}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Background Color</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{bgColor}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>

</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
passportOrder2: `
<table style="width: 100%;margin-bottom:5px;">
<tbody>
  <tr>
      <td>
        <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
      </td>
  </tr>
</tbody>
</table>
<hr/>

<p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

Thanks once again for choosing Ozelu. Your order for passport size photos soft copy with the below information have been processed.
<br/><br/>
We would love to hear your feedback about your experience.

<div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
<table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
 <tbody>
 <tr style="margin-bottom: 1rem">
 <td style="text-align: right;">
   <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
       <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
       <h5 style="margin: 0.2em auto;">Bad</h5>
     </a>
 </td>
 <td style="text-align: center;">
     <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
       <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
       <h5 style="margin: 0.2em auto;">Okay</h5>
     </a>
 </td>
 <td style="text-align: left;">
     <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
       <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
       <h5 style="margin: 0.2em auto;">Good</h5>
     </a>
 </td>
</tr>
 </tbody>
</table>
</div>
<br/><br/>

<u><strong> Your Provided Information:</strong> </u>
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Number Of People</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{numberOfPeople}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Purpose</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{purpose}</td>
</tr>



<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>
</table> 
<div style="margin-top:25px">
<div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
<div style="font-size:14px;padding-bottom:2px">Thank You!</div>
<div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
  printOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thanks once again for choosing Ozelu. Your order for photos printing with the below information have been delivered.
  <br/><br/>
  We would love to hear your feedback about your experience.

  <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
  <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
    <tbody>
      <tr style="margin-bottom: 1rem">
          <td style="text-align: right;">
            <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                <h5 style="margin: 0.2em auto;">Bad</h5>
              </a>
          </td>
          <td style="text-align: center;">
              <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                <h5 style="margin: 0.2em auto;">Okay</h5>
              </a>
          </td>
          <td style="text-align: left;">
              <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                <h5 style="margin: 0.2em auto;">Good</h5>
              </a>
          </td>
      </tr>
    </tbody>
  </table>
  </div>

  <br/><br/>
  <strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.

  <br/><br/>
  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
  `,
  documentOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  Thanks once again for choosing Ozelu. Your order for documents printing with the below information have been delivered.
  <br/><br/>
  We would love to hear your feedback about your experience.

  <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
  <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
     <tbody>
     <tr style="margin-bottom: 1rem">
     <td style="text-align: right;">
       <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
           <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
           <h5 style="margin: 0.2em auto;">Bad</h5>
         </a>
     </td>
     <td style="text-align: center;">
         <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
           <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
           <h5 style="margin: 0.2em auto;">Okay</h5>
         </a>
     </td>
     <td style="text-align: left;">
         <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
           <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
           <h5 style="margin: 0.2em auto;">Good</h5>
         </a>
     </td>
 </tr>
     </tbody>
   </table>
</div>

<br/><br/>
<strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.


  <br/><br/>
  <u><strong> Your Provided Information:</strong> </u>
  <br/><br/>
  
  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table> 
  <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
  `,
  foamBoardPanelOrder: `
    <table style="width: 100%;margin-bottom:5px;">
      <tbody>
        <tr>
            <td>
              <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
            </td>
        </tr>
      </tbody>
    </table>
    <hr/>

    <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

    Thanks once again for choosing Ozelu. Your order for foam board panels with the below information have been delivered.
    <br/><br/>
    We would love to hear your feedback about your experience.

    <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
    <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
      <tbody>
        <tr style="margin-bottom: 1rem">
            <td style="text-align: right;">
              <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                  <h5 style="margin: 0.2em auto;">Bad</h5>
                </a>
            </td>
            <td style="text-align: center;">
                <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                  <h5 style="margin: 0.2em auto;">Okay</h5>
                </a>
            </td>
            <td style="text-align: left;">
                <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                  <h5 style="margin: 0.2em auto;">Good</h5>
                </a>
            </td>
        </tr>
      </tbody>
    </table>
    </div>

    <br/><br/>
    <strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.

    <br/><br/>
    <strong> Your Provided Information:</strong> 
    <br/><br/>

    <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
    </tr>
    </table>
    <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
    </div>
  `,
  stickersPrintingOrder: `
    <table style="width: 100%;margin-bottom:5px;">
      <tbody>
        <tr>
            <td>
              <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
            </td>
        </tr>
      </tbody>
    </table>
    <hr/>

    <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

    Thanks once again for choosing Ozelu. Your order for stickers printing with the below information have been delivered.
    <br/><br/>
    We would love to hear your feedback about your experience.

    <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
    <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
      <tbody>
        <tr style="margin-bottom: 1rem">
            <td style="text-align: right;">
              <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                  <h5 style="margin: 0.2em auto;">Bad</h5>
                </a>
            </td>
            <td style="text-align: center;">
                <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                  <h5 style="margin: 0.2em auto;">Okay</h5>
                </a>
            </td>
            <td style="text-align: left;">
                <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                  <h5 style="margin: 0.2em auto;">Good</h5>
                </a>
            </td>
        </tr>
      </tbody>
    </table>
    </div>

    <br/><br/>
    <strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.

    <br/><br/>
    <strong> Your Provided Information:</strong> 
    <br/><br/>

    <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
    </tr>
    </table>
    <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
    </div>
  `,
  certificatesPrintingOrder: `
    <table style="width: 100%;margin-bottom:5px;">
      <tbody>
        <tr>
            <td>
              <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
            </td>
        </tr>
      </tbody>
    </table>
    <hr/>

    <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

    Thanks once again for choosing Ozelu. Your order for certificates printing with the below information have been delivered.
    <br/><br/>
    We would love to hear your feedback about your experience.

    <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
    <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
      <tbody>
        <tr style="margin-bottom: 1rem">
            <td style="text-align: right;">
              <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                  <h5 style="margin: 0.2em auto;">Bad</h5>
                </a>
            </td>
            <td style="text-align: center;">
                <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                  <h5 style="margin: 0.2em auto;">Okay</h5>
                </a>
            </td>
            <td style="text-align: left;">
                <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                  <h5 style="margin: 0.2em auto;">Good</h5>
                </a>
            </td>
        </tr>
      </tbody>
    </table>
    </div>

    <br/><br/>
    <strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.

    <br/><br/>
    <strong> Your Provided Information:</strong> 
    <br/><br/>

    <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
    </tr>
    </table>
    <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
    </div>
  `,
  businessCardsPrintingOrder: `
    <table style="width: 100%;margin-bottom:5px;">
      <tbody>
        <tr>
            <td>
              <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
            </td>
        </tr>
      </tbody>
    </table>
    <hr/>

    <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

    Thanks once again for choosing Ozelu. Your order for business cards printing with the below information have been delivered.
    <br/><br/>
    We would love to hear your feedback about your experience.

    <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
    <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
      <tbody>
        <tr style="margin-bottom: 1rem">
            <td style="text-align: right;">
              <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                  <h5 style="margin: 0.2em auto;">Bad</h5>
                </a>
            </td>
            <td style="text-align: center;">
                <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                  <h5 style="margin: 0.2em auto;">Okay</h5>
                </a>
            </td>
            <td style="text-align: left;">
                <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                  <h5 style="margin: 0.2em auto;">Good</h5>
                </a>
            </td>
        </tr>
      </tbody>
    </table>
    </div>

    <br/><br/>
    <strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.

    <br/><br/>
    <strong> Your Provided Information:</strong> 
    <br/><br/>

    <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
    </tr>
    </table>
    <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
    </div>
  `,
  canvasPrintingOrder: `
    <table style="width: 100%;margin-bottom:5px;">
      <tbody>
        <tr>
            <td>
              <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-fulfilment_okn8pb.png"/>
            </td>
        </tr>
      </tbody>
    </table>
    <hr/>

    <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

    Thanks once again for choosing Ozelu. Your order for canvas printing with the below information have been delivered.
    <br/><br/>
    We would love to hear your feedback about your experience.

    <div style="background-color: #fff; max-width: 1020;margin: 0 auto;padding: 25px;">
    <table style="width: 100%;font-family:Arial,Helvetica,sans-serif!important;">
      <tbody>
        <tr style="margin-bottom: 1rem">
            <td style="text-align: right;">
              <a href="https://ozelu.com/feedback" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056206/noto_face-with-raised-eyebrow_sj56vd.png" />
                  <h5 style="margin: 0.2em auto;">Bad</h5>
                </a>
            </td>
            <td style="text-align: center;">
                <a href="https://ozelu.com/feedback" target="_blank" style="text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_neutral-face_j4sm6y.png" />
                  <h5 style="margin: 0.2em auto;">Okay</h5>
                </a>
            </td>
            <td style="text-align: left;">
                <a href="https://g.page/r/CTkPLYCiusnBEBE/review" target="_blank" style="display: inline-block;text-align: center;text-decoration: none;color: #000000;">
                  <img width="60" height="60" src="https://res.cloudinary.com/dq83xons7/image/upload/v1700056205/noto_beaming-face-with-smiling-eyes_nznrdg.png" />
                  <h5 style="margin: 0.2em auto;">Good</h5>
                </a>
            </td>
        </tr>
      </tbody>
    </table>
    </div>

    <br/><br/>
    <strong>Privacy:</strong> If you have chosen your privacy preference for your photos to be deleted, this email is a confirmation that they are already deleted and if not, your photos will remain in our databases for 6 months from the day of your order and then deleted automatically.

    <br/><br/>
    <strong> Your Provided Information:</strong> 
    <br/><br/>

    <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
    </tr>

    <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
    </tr>
    <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
    </tr>
    </table>
    <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
    </div>
  `,
}

const htmlCancelledFormates = {
  passportOrder: `

  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  First of all thank you for choosing Ozelu. Your order for passport size photos with the below information have been canceled upon your confirmation.
  <br/><br/>
  You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
  <br/><br/>
  We are sad to not have been able to serve you this time but we hope to see you again. 


  <br/><br/>
<u><strong> Your Provided Information:</strong> </u>
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">

  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
  </tr>

  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Number Of People</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{numberOfPeople}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Per Person Photos</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{perPersonPhotos}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Purpose</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{purpose}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Size</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{size}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Background Color</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{bgColor}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>


<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>

</table> 
<div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
passportOrder2: `
<table style="width: 100%;margin-bottom:5px;">
<tbody>
  <tr>
      <td>
        <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
      </td>
  </tr>
</tbody>
</table>
<hr/>

<p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

First of all thank you for choosing Ozelu. Your order for passport size photos with the below information have been canceled upon your confirmation.
<br/><br/>
You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
<br/><br/>
We are sad to not have been able to serve you this time but we hope to see you again. 

<br/><br/>

<u><strong> Your Provided Information:</strong> </u>
<br/><br/>

<table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Service</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{service}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Number Of People</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{numberOfPeople}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Purpose</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{purpose}</td>
</tr>



<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
</tr>

<tr style="background-color: #dddddd;">
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
</tr>
<tr>
<td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
</tr>
</table> 
<div style="margin-top:25px">
<div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
<div style="font-size:14px;padding-bottom:2px">Thank You!</div>
<div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
</div>
`,
  printOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  First of all thank you for choosing Ozelu. Your order for photos printing with the below information have been canceled upon your confirmation.
  <br/><br/>
  You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
  <br/><br/>
  We are sad to not have been able to serve you this time but we hope to see you again. 

  <br/><br/>
  <strong> Your Provided Information:</strong> 
  <br/><br/>

  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table>
  <div style="margin-top:25px">
  <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
  <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
  <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
  `,
  documentOrder: `
  <table style="width: 100%;margin-bottom:5px;">
    <tbody>
      <tr>
          <td>
            <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
          </td>
      </tr>
    </tbody>
  </table>
  <hr/>

  <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

  First of all thank you for choosing Ozelu. Your order for documents printing with the below information have been canceled upon your confirmation.
  <br/><br/>
  You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
  <br/><br/>
  We are sad to not have been able to serve you this time but we hope to see you again. 

  <br/><br/>
  <u><strong> Your Provided Information:</strong> </u>
  <br/><br/>
  
  <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
  <tr style="background-color: #dddddd;">
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
  </tr>
  <tr>
    <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
  </tr>
  
  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
  </tr>

  <tr style="background-color: #dddddd;">
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
  </tr>
  <tr>
  <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
  </tr>
  </table> 
  <div style="margin-top:25px">
    <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
    <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
    <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
  </div>
  `,
  foamBoardPanelOrder: `
      <table style="width: 100%;margin-bottom:5px;">
        <tbody>
          <tr>
              <td>
                <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
              </td>
          </tr>
        </tbody>
      </table>
      <hr/>

      <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

      First of all thank you for choosing Ozelu. Your order for foam board panels with the below information have been canceled upon your confirmation.
      <br/><br/>
      You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
      <br/><br/>
      We are sad to not have been able to serve you this time but we hope to see you again. 

      <br/><br/>
      <strong> Your Provided Information:</strong> 
      <br/><br/>

      <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
      </tr>
      </table>
      <div style="margin-top:25px">
      <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
      <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
      <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
      </div>
  `,
  stickersPrintingOrder: `
      <table style="width: 100%;margin-bottom:5px;">
        <tbody>
          <tr>
              <td>
                <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
              </td>
          </tr>
        </tbody>
      </table>
      <hr/>

      <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

      First of all thank you for choosing Ozelu. Your order for stickers printing with the below information have been canceled upon your confirmation.
      <br/><br/>
      You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
      <br/><br/>
      We are sad to not have been able to serve you this time but we hope to see you again. 

      <br/><br/>
      <strong> Your Provided Information:</strong> 
      <br/><br/>

      <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
      </tr>
      </table>
      <div style="margin-top:25px">
      <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
      <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
      <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
      </div>
  `,
  certificatesPrintingOrder: `
      <table style="width: 100%;margin-bottom:5px;">
        <tbody>
          <tr>
              <td>
                <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
              </td>
          </tr>
        </tbody>
      </table>
      <hr/>

      <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

      First of all thank you for choosing Ozelu. Your order for certificates printing with the below information have been canceled upon your confirmation.
      <br/><br/>
      You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
      <br/><br/>
      We are sad to not have been able to serve you this time but we hope to see you again. 

      <br/><br/>
      <strong> Your Provided Information:</strong> 
      <br/><br/>

      <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
      </tr>
      </table>
      <div style="margin-top:25px">
      <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
      <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
      <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
      </div>
  `,
  businessCardsPrintingOrder: `
      <table style="width: 100%;margin-bottom:5px;">
        <tbody>
          <tr>
              <td>
                <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
              </td>
          </tr>
        </tbody>
      </table>
      <hr/>

      <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

      First of all thank you for choosing Ozelu. Your order for business cards printing with the below information have been canceled upon your confirmation.
      <br/><br/>
      You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
      <br/><br/>
      We are sad to not have been able to serve you this time but we hope to see you again. 

      <br/><br/>
      <strong> Your Provided Information:</strong> 
      <br/><br/>

      <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
      </tr>
      </table>
      <div style="margin-top:25px">
      <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
      <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
      <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
      </div>
  `,
  canvasPrintingOrder: `
      <table style="width: 100%;margin-bottom:5px;">
        <tbody>
          <tr>
              <td>
                <img alt="logo" style="width: 100%;" src="https://res.cloudinary.com/dq83xons7/image/upload/v1699890726/order-cancellation_px02bx.png"/>
              </td>
          </tr>
        </tbody>
      </table>
      <hr/>

      <p>Dear <b>{firstname} {lastname} ,</b></p>  <br/>

      First of all thank you for choosing Ozelu. Your order for canvas printing with the below information have been canceled upon your confirmation.
      <br/><br/>
      You should have already received conformation from our payment gateway partner, Stripe, however if not, please do let us know.
      <br/><br/>
      We are sad to not have been able to serve you this time but we hope to see you again. 

      <br/><br/>
      <strong> Your Provided Information:</strong> 
      <br/><br/>

      <table style="font-family: arial, sans-serif;border-collapse: collapse;width: 100%;">
      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">First Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{firstname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Last Name</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{lastname}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Phone</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{phone}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Email</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{email}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Address</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{address}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">City</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{city}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Area</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{area}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Privacy</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{privacy}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Comments</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{comments}</td>
      </tr>

      <tr style="background-color: #dddddd;">
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px;">Price</td>
      </tr>
      <tr>
      <td style="border: 1px solid #dddddd;text-align: left;padding: 8px 8px 8px 30px;">{price}</td>
      </tr>
      </table>
      <div style="margin-top:25px">
      <div style="font-size: 14px;padding-bottom: 2px;">For any kind of support, please email <b>care@ozelu.com.</b></div><br/>
      <div style="font-size:14px;padding-bottom:2px">Thank You!</div>
      <div style="font-size:14px;padding-bottom:2px">Your <b>Ozelu Team</b></div>
      </div>
  `,
}

module.exports = {
  htmlConfirmationFormates,
  htmlFulfillmentFormates,
  htmlCancelledFormates
}
