
const AutomationTrigger = () => {
  const exciseResponse = {
    _id: '6769044aa03ae05800a0a5cd',
    fileName: 'excise201import973',
    referenceId: 390135,
    orgId: '661934a7e75ffcc834ac2606',
    createdBy: '6734a0d0e45e1f3f404535bb',
    companyName: 'Larsen and Tourbo',
    productName: 'Pepsi',
    productType: 'Cool Drinks',
    formName: 'excise201import',
    status: 'In Queue',
    fileUrl:
      'https://taxlabs-excise-dev.in-maa-1.linodeobjects.com/excise/661934a7e75ffcc834ac2606/6734a0d0e45e1f3f404535bb/excise201import/13e1a6ec-5e83-42f1-982d-a02cb370d96c',
    templateData: {
      mappedData: [
        {
          key: 'trn',
          name: 'TRN',
          value: '100000000000000',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'legalNameOfTheEntityEnglish',
          name: 'Legal name of entity',
          value: 'company xyz',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'legalNameOfTheEntityArabic',
          name: 'Legal name of entity in Arabic',
          value: 'شركة xyz',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'emirateArrivingTo',
          name: 'Emirate arriving to',
          value: 'dubai',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'expectedDateOfImportReleaseFromDesignatedZone',
          name: 'Expected date of import/ release from designated zone',
          value: '09/10/2024',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'exciseDeclarationRelatedTo',
          name: 'Excise Declaration related to',
          value: 'import',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'areImportedGoodsDtsGoods',
          name: 'Are Imported Goods DTS Goods?',
          value: 'yes',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'shipmentId',
          name: 'Legal Shipment Id',
          value: '123456',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'portEntry',
          name: 'Port Entry',
          value: 'ducamz customs center, dubai',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'itemCode',
          name: 'Item code',
          value: '4971502',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'hsCode',
          name: 'HS code',
          value: '22 02 10 21',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'countryOfOrigin',
          name: 'Country of origin',
          value: 'united arab emirates',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'brandName',
          name: 'Brand name',
          value: 'coco cola',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'itemDescription',
          name: 'Item description',
          value: 'description',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'unitOfMeasurement',
          name: 'Unit of measurement',
          value: 'unit',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'productDescription',
          name: 'Product description',
          value: 'carbonated description',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'excise',
          name: 'Excise',
          value: '0.5',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'retailSellingPrice',
          name: 'Retail selling price',
          value: '3',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'designatedPrice',
          name: 'Designated price',
          value: '3',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'quantity',
          name: 'Quantity',
          value: '3',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'name',
          name: 'Name',
          value: 'kiran',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'nameInArabic',
          name: 'Name in Arabic',
          value: 'شركة ',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'mobileCountryCode',
          name: 'Mobile country code',
          value: '971',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'number',
          name: 'Number',
          value: '9999999999',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'email',
          name: 'Email',
          value: 'kiran12@gmail.com',
          dataType: 'string',
          validation: null,
        },
        {
          key: 'dateOfSubmission',
          name: 'Date of submission',
          value: '15/10/2024',
          dataType: 'string',
          validation: null,
        },
      ],
      unmappedData: [],
    },
    createdAt: '2024-12-23T06:33:46.174Z',
    updatedAt: '2024-12-23T06:39:02.857Z',
    __v: 0,
    userName: 'tapej51891',
    ftaFileUrl:
      'https://taxlabs-excise-dev.in-maa-1.linodeobjects.com/fta_exports/6769044aa03ae05800a0a5cd/7de259b0-c916-407c-b48b-58c86dbb961f.xlsx',
  };
  const handleTestRun = async () => {
    console.log("try-1")
    try {
      console.log('try-2');
      console.log('Request Body:', exciseResponse );

      //const url = 'https://eservices.tax.gov.ae/#/Logon';
     const response = await fetch('http://localhost:5000/api/run-cypress', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
       },
       body: JSON.stringify({ exciseResponse }), // Sending URL to the backend
     });
      console.log('try-3');
      const result = await response.json();
      console.log('try-4');
      console.log(result.message);
      // Logs the response
    } catch (error) {
      console.error('Error triggering test:', error);
    }
  };

  return <button onClick={handleTestRun}>Run Cypress Test</button>;
};

export default AutomationTrigger;
