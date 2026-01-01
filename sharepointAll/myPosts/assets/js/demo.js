
/* Get data from List -----START----- */ 
function GetListItems() { 

    // alert("Inside Get List Function");
    //var url = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('DemoPage')/items";
    debugger;
    var url = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('DemoPage')/items?$select=*,AttachmentFiles&$expand=AttachmentFiles";
    // var url = _spPageContextInfo.webAbsoluteUrl + "/_api/web/GetFolderByServerRelativeUrl('SiteAssets/templateOne/images')/Files";
    $.ajax({
        url: url,
        type: "GET",
        headers: {
            "accept": "application/json;odata=verbose",
        },
        success: onSuccess,
        error: onError
    });

}

function onSuccess (data) {
  
    debugger;
    // alert("Entered Success"); 
    var items = data.d.results;
    var allItems = "";

    // console.log(data);
 
    for (var i=0; i<items.length; i++) {

    var itemAttachmentMultiple = items[i].AttachmentFiles.results.length;  
    var itemAttachmentResult = items[i].AttachmentFiles.results[0];  

    if ( itemAttachmentMultiple > 1 ) {
        var itemAttachment = items[i].AttachmentFiles.results[0].ServerRelativeUrl;
    }
    else {
        if ( itemAttachmentResult === undefined ) {
            var itemAttachment = "../SiteAssets/templateOne/images/motivational-theme-gb1.jpg";
        }
        else {
            var itemAttachment = items[i].AttachmentFiles.results[0].ServerRelativeUrl;
        }
    }

    $("#main-dynamic-display").append('<div class="row sub-main-display-box">'+
                                          '<div class="col-sm-3 left-display">'+
                                            '<img src='+ itemAttachment +'>'+
                                          '</div>'+
                                          '<div class="col-sm-9 right-display">'+
                                            '<p style="font-size: 20px;"><b><span>'+ items[i].Title +'</span></b></p>'+
                                            '<p style="font-size: 14px;"><span class="DemoPageList-Des">'+ items[i].Description +'</span></p>'+
                                            '<p style="font-size: 14px;"><b>Department: </b> <span>'+ items[i].Department +'</span> </p>'+
                                            '<p style="font-size: 14px;"><b>Posted By: </b> <span>'+ items[i].UserName +'</span> </p>'+
                                          '</div>'+
                                      '</div>');

    }

    $(".DemoPageList-Des").text(function(index, currentText) {
      var maxLength = 250;
      if(currentText.length >= maxLength) {
        return currentText.substr(0, maxLength) + "...";
      } else {
        return currentText;
      } 
    });

    // for (var i=0; i<items.length; i++) {

    //     allItems += "Title:"+ items[i].Title + "\n" +
    //                 "Description:" + items[i].Description + "\n" +
    //                 "Department:" + items[i].Department + "\n" +
    //                 "Posted By:" + items[i].UserName + "\n\n";

    // }

    // $("#showListData").append("<div> <b>" + items[0].Title + "</b> <br>" + 
    //                                 "<p>" + items[0].Description + "</p> <br>" +
    //                                 "<b>" + items[0].Department + "</b> <br>" +
    //                                 "<b>" + items[0].UserName + "</b>" +
    //                           "</div> ");

    // alert(allItems);
    // console.log (allItems);
    console.log (items);

}

function onError (error) {

    alert("Entered error");
    alert(JSON.stringify(error));

}
/* Get data from List -----END----- */ 


/* Create/Input or Post data into List -----START----- */ 

function InputModalData() {
  // debugger
  var modalTitle = $("#myDemoPageModalTitle").val();
  var modalDes = $("#myDemoPageModalDes").val();
  var modalDept = $("#myDemoPageModalDept").val();

  $("#myDemoPageModalDept").change(function(){
    // debugger
    var modalDept = $(this).children("option:selected").val();
  });

  var modalUser = $("#myDemoPageModalUserName").val();

  alert("Title: "+ modalTitle +"\r\n"+"Description: "+ modalDes +"\r\n"+ "Department: "+ modalDept +"\r\n"+ "Posted By: "+ modalUser +"\r\n" );

}

function InputItem() {
  debugger;
  var modalTitle = $("#myDemoPageModalTitle").val();
  var modalDes = $("#myDemoPageModalDes").val();
  var modalDept = $("#myDemoPageModalDept").val();
  $("#myDemoPageModalDept").change(function(){
    var modalDept = $(this).children("option:selected").val();
  });
  var modalUser = $("#myDemoPageModalUserName").val();

  var restEndPointForInput = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('DemoPage')/items";
  var inputListName = "SP.Data." + "DemoPage" + "ListItem";
  
  $.ajax({
      url: restEndPointForInput,
      type: "POST",
      data: JSON.stringify({
          __metadata: {
              type: inputListName
          },
          Title: modalTitle,
          Description: modalDes,
          Department: modalDept,
          UserName: modalUser
          }),
      headers: {
          "Accept": "application/json;odata=verbose",
          "Content-Type": "application/json;odata=verbose",
          "X-RequestDigest": $("#__REQUESTDIGEST").val(),
          "X-HTTP-Method": "POST"
      },
      success: onInputSuccess,
      error: onInputError
  });

}

function onInputSuccess() {

  alert("Item added to the SharePoint list");

}

function onInputError(error) {

  alert("Entered Input error");
  alert(JSON.stringify(error));

}
/* Create/Input or Post data into List -----END----- */ 


$(document).ready(function(){

  // we call the function
  GetListItems();

});


// When everthing is loaded on the window, then trigger this code
// window.onload = function() {
// // $(window).load(function() {

//   alert("Inside window.on load !");

// };






