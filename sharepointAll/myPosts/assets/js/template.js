
/* To show the data that we are about to input in our sharepoint List */

function PostModalDataCheck() {

    var modalTitle = $("#myDemoPageModalTitle").val();
    var modalDes = $("#myDemoPageModalDes").val();
    // $("#myDemoPageModalDept").change(function () {
    //     // debugger
    //     var modalDept = $(this).children("option:selected").val(); 
    // });
    var modalDept = $("#myDemoPageModalDept").val();
    var modalUser = $("#myDemoPageModalUserName").val();

    alert("Title:  " + modalTitle + "\r\n" + "Description:  " + modalDes + "\r\n" + "Department:  " + modalDept + "\r\n" + "Posted By:  " + modalUser + "\r\n");

}
 
/*  To clear or empty the inputs on closing the modal */

function PostModalDataClear() {

    $("#myDemoPageModalTitle").val("");
    $("#myDemoPageModalDes").val("");
    $("#myDemoPageModalDept").val("");
    $("#myDemoPageModalUserName").val("");

    var pickerDivId = 'peoplePickerDiv';
    var peoplePicker = SPClientPeoplePicker.SPClientPeoplePickerDict[pickerDivId + "_TopSpan"];
    
    if (peoplePicker) {
        peoplePicker.DeleteProcessedUser(); 
        // peoplePicker.ResetUnresolvedUser();
        // peoplePicker.ClearPeoplePicker();
    }

    $("#DemoPageModalUpload").val("");
    $("#preview-attachments").empty();
    // Clear the array
    attachments = [];
    console.log("The array attachments length is: "+ attachments.length +" . After closing the input model");
    // Clear the array
    myNewAttachments = [];
    console.log("The array myNewAttachments length is: "+ myNewAttachments.length +" . After closing the input model");

}

/* For attachment preview before uploading the attachments to the Sharepoint List START */

// global variables
var attachments = []; // Array to store the file objects
var myNewAttachments = [];
var updateDelItemsListAttachments = [];

$(document).ready(function () {
    // Function to handle file selection event
    $('#DemoPageModalUpload').on('change', function (event) {
        // debugger
        var files = event.target.files; // Get the selected files
        //   var attachments = []; // Array to store the file objects

            // Iterate through each file
            for (var i = 0; i < files.length; i++) {

                var file = files[i];
                
                // Check if the file already exists in attachments array
                var isDuplicate = attachments.some(function (currentAttachment) {
                    return currentAttachment.name === file.name && currentAttachment.size === file.size;
                });
                
                if (!isDuplicate) {
                    attachments.push(file); // Add the file object to the array
                }

            }

            showAttachmentPreview(attachments); // Show attachment preview

    });
});
 
// Function to show attachment preview
function showAttachmentPreview(attachments) {

    var attachPreviewHTML = "";

    // Iterate through each attachment
    for (var i = 0; i < attachments.length; i++) {

        var file = attachments[i];

        // Append the div to the container element
        attachPreviewHTML += '  <div class="attachment-preview">' +
                                    '<span>' + file.name + '</span>' +
                                    '<i class="fa fa-times-circle attach-remove-btn" aria-hidden="true" id="attach-remove' + i + 
                                    '" onclick="handleRemoveButtonClick(event, '+ i +')"></i>' +
                                '</div>'; 

    }

    // Clear previous previews
    $('#preview-attachments').empty(); 
    $('#preview-attachments').append(attachPreviewHTML);
    
    myNewAttachments = attachments;
    // myNewAttachments = attachments.slice(); // Create a shallow copy of the attachments array
    
}

function handleRemoveButtonClick(event, index) {

    var myRemoveButtonID = event.target.id;
    $('#' + myRemoveButtonID).closest('.attachment-preview').remove(); // Find the closest attachment preview element and remove it

    if (index !== -1) {
        delete attachments[index]; // Remove the file object from the attachments array
    }
    attachments = attachments.filter(function(_, indexvalue) {
        return indexvalue !== index;
    });

    showAttachmentPreview(attachments);

    // myNewAttachments = attachments.filter(function(_, indexvalue) {
    //     return indexvalue !== index;
    // });
    
}

/* For attachment preview before uploading the attachments to the Sharepoint List END */

/* For people picker in input data form modal START */

$(document).ready(function () {
    // SP.SOD.executeFunc('sp.js', 'SP.ClientContext', function () {
        initializePeoplePicker('peoplePickerDiv');
    //});
});

function initializePeoplePicker(peoplePickerElementId) {
    var schema = {};
    schema['PrincipalAccountType'] = 'User,SPGroup';
    schema['SearchPrincipalSource'] = 15;
    schema['ResolvePrincipalSource'] = 15;
    schema['AllowMultipleValues'] = true;
    schema['MaximumEntitySuggestions'] = 50;
    schema['Width'] = '100%';

    SPClientPeoplePicker_InitStandaloneControlWrapper(peoplePickerElementId, null, schema);

    // Add initial help text peoplePickerDiv_TopSpan_InitialHelpText
    var initialHelpText = document.getElementById(peoplePickerElementId + "_TopSpan_InitialHelpText");
    if (initialHelpText) {
        initialHelpText.innerHTML = "Enter a person's name or email address";
    }

}
 
function EnsureUserMulti(ID) 
{
	var UserId =[];    
    var peoplePickerTopDivId = ID;
    var peoplePicker = this.SPClientPeoplePicker.SPClientPeoplePickerDict[peoplePickerTopDivId];
    var users = peoplePicker.GetAllUserInfo(); 
    for(var i=0; i<users.length; i++)
    {
    	var arryuser = users[i];
    	if(arryuser) 
    	{
    		var payload = { 'logonName': arryuser.Key}; 
    		$.ajax({
    			url: _spPageContextInfo.webAbsoluteUrl + "/_api/web/ensureuser",
    		    type: "POST",
    		    async:false,
    		    contentType: "application/json;odata=verbose",
    		    data: JSON.stringify(payload),
    		    headers: {
    		        "X-RequestDigest": $("#__REQUESTDIGEST").val(),
    		        "accept": "application/json;odata=verbose"
    		    },
        		success: function(data, status, xhr) 
        		{     
        	 		var Users = data.d.Id;
        	 		UserId.push(Users)        	 		          
        		},
        		error: function(xhr, status, error) 
        		{  
                    alert(JSON.stringify(error));
        		}
    		}); 
    	}    	   
    	else 
    	{
    	    UserId = 0;
    	}
    } 
   	return UserId;    
}

// For single user in people picker
// function ensureUser(ID) 
// {
// 	var UserId =0;    
//     var peoplePickerTopDivId = ID;
//     var peoplePicker = 
//     this.SPClientPeoplePicker.SPClientPeoplePickerDict[peoplePickerTopDivId];
//     var users = peoplePicker.GetAllUserInfo();
//     var arryuser = users[0];
//     if(arryuser) 
//     {
//     	var payload = { 'logonName': arryuser.Key}; 
//     	$.ajax({
//     	    url: _spPageContextInfo.webAbsoluteUrl + "/_api/web/ensureuser",
//     	    type: "POST",
//     	    async:false,
//     	    contentType: "application/json;odata=verbose",
//     	    data: JSON.stringify(payload),
//     	    headers: {
//     	        "X-RequestDigest": $("#__REQUESTDIGEST").val(),
//     	        "accept": "application/json;odata=verbose"
//     	            },
//         	success: function(data, status, xhr) 
//         	{     
//          		UserId = data.d.Id;          
//         	},
//         	error: function(xhr, status, error) 
//         	{  
        	
//         	}
//     	}); 
//     }   
//     else 
//     {
//         UserId = 0;
//     } 
//    	return UserId;    
// }


/* For people picker in input data form modal END */
 
/* Input or Post data into List -----START----- */

function PostListItems() {

    debugger;
    // alert("Entered inside PostListItems() function!");

    var inputTitle = $("#myDemoPageModalTitle").val();
    var inputDes = $("#myDemoPageModalDes").val();
    var inputDept = $("#myDemoPageModalDept").val();
    var inputUserName = $("#myDemoPageModalUserName").val();
    var EmployeeID = EnsureUserMulti($('#peoplePickerDiv').children().children().attr('id'));
    

    // SharePoint REST endpoint URL
    var restEndPointPost =
        _spPageContextInfo.webAbsoluteUrl +
        "/_api/web/lists/getByTitle('TemplateDetails')/items";
    // SharePoint metadata type - List name
    var inputListName = "SP.Data.TemplateDetailsListItem";

    // Create the list item
    $.ajax({
        url: restEndPointPost,
        type: "POST",
        data: JSON.stringify({
            __metadata: {
                type: inputListName,
            },
            Title: inputTitle,
            Description: inputDes,
            Department: inputDept,
            UserName: inputUserName,
            UserNamePPId: { 'results': EmployeeID }
        }),
        headers: {
            Accept: "application/json;odata=verbose",
            "Content-Type": "application/json;odata=verbose",
            "X-RequestDigest": $("#__REQUESTDIGEST").val(),
            "X-HTTP-Method": "POST",
        },
        success: onPostSuccess,
        error: function (error) {
            // Handle error
            alert("Some error has occurred while adding the item to the SharePoint List");
            alert(JSON.stringify(error));
        },
    });
}

function onPostSuccess(data) {
    debugger

    // On successful creation of the list item
    var itemId = data.d.Id;

    // savePeoplePickerValue(itemId);

    uploadAttachment(itemId); // Call the function to upload attachment

}

function uploadAttachment(itemId) {
    debugger

    // Buffer used to get attachment data
    var GetImageBuffer = function (AttachImage) {
        debugger
        var deferred = $.Deferred();
        var reader = new FileReader();

        reader.onload = function (e) {
            deferred.resolve(e.target.result);
        }

        reader.onerror = function (e) {
            deferred.reject(e.target.error);
        }

        reader.readAsArrayBuffer(AttachImage);
        return deferred.promise();
    };

    if (myNewAttachments.length > 0) {
        debugger

        var attachmentCount = myNewAttachments.length;
        var uploadedCount = 0;

        $.each(myNewAttachments, function (index, value) {
            GetImageBuffer(value).then(function (buffer) {
                var OrginalFileName = value.name;
                var ModifiedFileName = OrginalFileName.replace(/[^.a-zA-Z0-9]/ig, "");
                $.ajax({
                    url: _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getbytitle('TemplateDetails')/items(" + itemId + ")/AttachmentFiles/add( FileName='" + ModifiedFileName + "')",
                    method: 'POST',
                    data: buffer,
                    async: false,
                    processData: false,
                    headers:
                    {
                        "Accept": "application/json;odata=verbose",
                        "content-type": "application/json;odata=verbose",
                        "X-RequestDigest": $("#__REQUESTDIGEST").val()
                    },
                    success: function (data) {
                        uploadedCount++;
                        alert(" Attachment No: " + uploadedCount + " uploaded successfully! ");
                        if (uploadedCount === attachmentCount) {
                            alert('All attachments uploaded successfully.');
                            alert("Item ( All data ) added to the SharePoint list successfully!");
                            // // Clear the array
                            // myNewAttachments = [];
                        }
                    },
                    error: function (data) {
                        alert('Some Error While Uploading Attachment!');
                        console.log(data);
                        alert(JSON.stringify(data));
                    }
                });
            });
        });
    }
    else {
        // No file selected, directly call the success function
        alert("Item added to the SharePoint list successfully Without Attachment!");
    }

}

/* Input or Post data into List -----END----- */


/* Read or Get data from List -----START----- */

function GetListItems() {

    debugger;
    alert("Entered inside GetListItems() function!");

    // // SharePoint REST endpoint URL
    // var restEndPointGet = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('TemplateDetails')/items";

    // SharePoint REST endpoint URL
    var restEndPointGet = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('TemplateDetails')/items?$select=*,AttachmentFiles&$expand=AttachmentFiles";

    $.ajax({
        url: restEndPointGet,
        type: "GET",
        headers: {
            "accept": "application/json;odata=verbose",
        },
        success: onGetSuccess,
        error: function (error) {
            // Handle error
            alert("Some error has occurred while getting data from the SharePoint List");
            alert(JSON.stringify(error));
        }
    });

}

function onGetSuccess(data) {

    debugger;
    // alert("Entered onGetSuccess function");
    var items = data.d.results;

    // // This will return all values as [object Object] as per the length of data present in the List
    // alert(items); 
    // var allItems = "";
    // for (var i=0; i<items.length; i++) {
    //     allItems += "ID:  " + items[i].ID + " Title is:  " + items[i].Title + " , Description is:  " + items[i].Description + 
    //     " , Department is:  " + items[i].Department + " , User name is:  " + items[i].UserName + " & Attachments are:  " + 
    //     items[i].AttachmentFiles.results.length + " END of " + i + " \r\n " ;
    // }
 
    // alert(allItems);
    // console.log(allItems);

    var displayHomeHtml = "";
    $("#main-dynamic-display").empty();

    for (var i=0; i<items.length; i++) {

        var itemsAttachmentLength = items[i].AttachmentFiles.results.length;

        if ( itemsAttachmentLength ) {

            var itemsLastAttachment = itemsAttachmentLength - 1;
            var itemsAttachmentURL = items[i].AttachmentFiles.results[itemsLastAttachment].ServerRelativeUrl;

        }

        else {
            var itemsAttachmentURL = "../SiteAssets/templateOne/assets/images/black.jpg";
        }

        displayHomeHtml += '<div class="row sub-display-box">'+
                                            '<div class="col-sm-3 left-display">'+
                                                '<img src='+itemsAttachmentURL+' alt="Attachment Image">'+
                                            '</div>'+
                                            '<div class="col-sm-9 right-display">'+
                                                '<p style="font-size: 20px;" class="template-details-title"><b>'+ items[i].Title +'</b></p>'+
                                                '<div style="font-size: 14px;" class="template-details-des">'+ items[i].Description + '</div>'+
                                                '<p style="font-size: 14px;" class="template-details-dept">'+
                                                    '<b>Department: </b> <span>'+ items[i].Department +'</span>'+ 
                                                '</p>'+
                                                '<p style="font-size: 14px;" class="template-details-username">'+
                                                    '<b>Posted By: </b> <span>'+ items[i].UserName +'</span>'+ 
                                                '</p>'+
                                            '</div>'+
                                          '</div>';
    }
    
    $("#main-dynamic-display").append(displayHomeHtml);

}

/* Read or Get data from List -----END----- */


/* show data from the List on UpdateDelete Modal START */

function AppendUpdateDeleteModal() {

    debugger;
    // alert("Entered inside AppendUpdateDeleteModal() function!");

    // Show the loader once we click on 'Show List Data' Btn to load data
    $('#modal-loader').show();

    // SharePoint REST endpoint URL
    // var restEndPointGet = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('TemplateDetails')/items?$select=*,AttachmentFiles&$expand=AttachmentFiles";
    var restEndPointGet = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('TemplateDetails')/items?" +
    "$select=*,AttachmentFiles,UserNamePP/Title&" +
    "$expand=AttachmentFiles,UserNamePP";

    $.ajax({
        url: restEndPointGet,
        type: "GET",
        headers: {
            "accept": "application/json;odata=verbose",
        },
        success: onAppendUpdateDeleteModalSuccess,
        error: function (error) {
            // Handle error
            alert("Some error has occurred while getting data from the SharePoint List");
            alert(JSON.stringify(error));
        }
    });

}

function onAppendUpdateDeleteModalSuccess(data) {

    debugger;
    // alert("Entered onAppendUpdateDeleteModalSuccess function");
    var myUpdateDelItems = data.d.results;

    $("#append-in-update-delete-table").empty();
    var updateDeleteModalHTML = '';
    var updateDeleteModalPostedBy = '';
    

    for (var i=0; i<myUpdateDelItems.length; i++) {

        if ( myUpdateDelItems[i].UserName !== null ) {
            updateDeleteModalPostedBy = myUpdateDelItems[i].UserName;
        }
        else {
            if( myUpdateDelItems[i].UserNamePP.results !== undefined ) {
                updateDeleteModalPostedBy = myUpdateDelItems[i].UserNamePP.results[0].Title; 
            }
            else {
                updateDeleteModalPostedBy = '';
            }
        }

        var updateDelItemsAttachmentsLength = myUpdateDelItems[i].AttachmentFiles.results.length;
        updateDelItemsAttachments = myUpdateDelItems[i].AttachmentFiles.results;
        updateDelItemsListAttachments[i] = updateDelItemsAttachments; 

        if ( updateDelItemsAttachmentsLength ) {

            var updateDelItemsAttachmentsFileNames = '';             

            for (j=0; j<updateDelItemsAttachmentsLength; j++) {

                
                updateDelItemsAttachmentsFileNames +=   '<div class="update-attach-preview" id="update-attach-preview-id'+ i+j +'">'+
                                                            '<span>'+ updateDelItemsAttachments[j].FileName +'</span>'+
                                                            '<i class="fa fa-times-circle attach-remove-btn modal-inputs-hidden close-btn-ival-'+ i +'" aria-hidden="true" id="update-attach-remove'+ j +'" data-update-original-id="'+ myUpdateDelItems[i].ID +'" data-update-attach-name="'+ updateDelItemsAttachments[j].FileName +'"onclick="handleRemoveButtonClickInListUpdate(event, '+ i+j +')">'+
                                                            '</i>'+
                                                        '</div>';
 
            }

        }

        else {

            var updateDelItemsAttachmentsFileNames = '';
            updateDelItemsAttachmentsFileNames = '<div class="no-attach-found-in-update-modal">No Attachment Found</div>';
        }
        

        updateDeleteModalHTML += '<tr id="modal-tr-index-'+ i +'">'+
                                    '<td>'+
                                        '<input type="text" class="form-control modal-inputs-hidden" id="myDemoPageUpDelModalTitle'+ i +'" maxlength="90" value="' + myUpdateDelItems[i].Title + '">'+
                                        '<div id="myUpDelModalTitle'+ i +'">'+myUpdateDelItems[i].Title+'</div>'+
                                    '</td>'+
                                    '<td>'+
                                        '<textarea class="form-control modal-inputs-hidden" rows="4" id="myDemoPageUpDelModalDes'+ i +'">' + myUpdateDelItems[i].Description + '</textarea>'+
                                        '<div id="myUpDelModalDes'+ i +'">'+myUpdateDelItems[i].Description+'</div>'+
                                    '</td>'+
                                    '<td>'+
                                        '<select class="form-control modal-inputs-hidden" id="myDemoPageUpDelModalDept'+ i +'">'+
                                            '<option value="" selected>-select-</option>'+
                                            '<option' + (myUpdateDelItems[i].Department === 'Technical Department' ? ' selected' : '') + '>Technical Department</option>' +
                                            '<option' + (myUpdateDelItems[i].Department === 'IT Department' ? ' selected' : '') + '>IT Department</option>' +
                                            '<option' + (myUpdateDelItems[i].Department === 'HR Department' ? ' selected' : '') + '>HR Department</option>' +
                                            '<option' + (myUpdateDelItems[i].Department === 'Admin Department' ? ' selected' : '') + '>Admin Department</option>' +
                                            '<option' + (myUpdateDelItems[i].Department === 'Business/Sales Department' ? ' selected' : '') + '>Business/Sales Department</option>' +
                                            '<option' + (myUpdateDelItems[i].Department === 'Finance Department' ? ' selected' : '') + '>Finance Department</option>' +
                                        '</select>'+
                                        '<div id="myUpDelModalDept'+ i +'">'+myUpdateDelItems[i].Department+'</div>'+
                                    '</td>'+
                                    '<td>'+
                                        '<input type="text" class="form-control modal-inputs-hidden" id="myDemoPageUpDelModalUserName'+ i +'" value="' + updateDeleteModalPostedBy + '">'+
                                        '<div class="display-people-picker-name-on-edit modal-inputs-hidden" id="myDemoPageUpDelModalUserNamePP'+ i +'"> <span> UserNamePP: </span>' + updateDeleteModalPostedBy + ' </div>'+
                                        '<div id="myUpDelModalUserName'+ i +'">'+ updateDeleteModalPostedBy +'</div>'+
                                    '</td>'+
                                    '<td>'+
                                        '<div class="Upload_box modal-inputs-hidden" id="upload-box-UpDelModal'+ i +'">'+
                                            '<input type="file" class="DemoPageModalDragUpload" name="file" id="DemoPageUpDelModalUpload'+ i +'" data-custom-update-input-gid="'+ i +'" onchange="updateModalAttachUpload(event, '+ i +')" '+
                                            'title="Files extensions allowed are jpg, png, jpeg and gif." multiple="">'+
                                            '<label for="DemoPageModalUpload" class="DemoPageModalUploadLabel"'+
                                            'title=" Only JPEG, JPG, GIF and PNG formats are allowed." value="">'+
                                            'Click &amp; Drop here'+ 
                                        '</div>'+
                                        '<div id="preview-attachments-UpDelModal'+ i +'" class="previewattachmentsUpDelModalBox modal-inputs-hidden"></div>'+
                                        '<div class="myUpDelModalAttachmentsBox" id="myUpDelModalAttachments'+ i +'">'+                                                                     updateDelItemsAttachmentsFileNames +                         
                                        '</div>'+
                                    '</td>'+
                                    '<td>'+
                                        '<a class="edit-btn" id="modal-edit-index-'+ i +'" title="click here to edit this rows data" onclick="EditListItems(event,'+ i +')"><i class="fa fa-pencil"></i></a>'+
                                        '<a class="stop-edit-btn modal-inputs-hidden" id="modal-stop-edit-index-'+ i +'" title="click here to stop editing this rows data" onclick="EditListItems(event,'+ i +')"><i class="fa fa-times"></i></a>'+
                                        '<a class="delete-btn" id="modal-delete-index-'+ i +'" title="click here to delete this rows data from its SP List" data-custom-list-id="'+ myUpdateDelItems[i].ID +'" onclick="DeleteListItems(event,'+ i +')"><i class="fa fa-trash"></i></a>'+
                                        '<a class="update-btn modal-inputs-hidden" id="modal-update-index-'+ i +'" title="click here to update this rows data to its SP List" data-custom-list-id="'+ myUpdateDelItems[i].ID +'" onclick="UpdateListItems(event,'+ i +')"><i class="fa fa-cloud-upload"></i></a>'+
                                    '</td>'+
                                  '</tr> '; 
    }

    $("#append-in-update-delete-table").append(updateDeleteModalHTML);

    // Hide the loader once data is loaded
    // $('#modal-loader').hide();
    setTimeout( function(){ $('#modal-loader').hide(); }, 3500 );
}

function handleRemoveButtonClickInListUpdate(event, index) {

    var myListOriginalID = event.currentTarget.getAttribute("data-update-original-id");
    var myListAttachFileName = event.currentTarget.getAttribute("data-update-attach-name");

    var attachRemoveBtnID = 'update-attach-preview-id'+ index;

     var updateAttachDeleteConfirmDialogBox = confirm("Do you want to delete this attachment file from the SharePoint List ?");

    if (updateAttachDeleteConfirmDialogBox == true) {
        
        // SharePoint REST endpoint URL
        var restEndpointAttachDelete = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/GetByTitle('TemplateDetails')/GetItemById(" + myListOriginalID + ")/AttachmentFiles/getByFileName('" + myListAttachFileName + "')";

        $.ajax({  
            url: restEndpointAttachDelete,  
            type: "POST",    
            headers: {  
                "Accept": "application/json;odata=verbose",  
                "X-Http-Method": "DELETE",  
                "X-RequestDigest": $("#__REQUESTDIGEST").val(),  
                "If-Match": "*"  
            },  
            success: function(data) {  
                $('#' + attachRemoveBtnID).remove();
                alert('SharePoint attachment file with ID:'+ myListOriginalID +' & name: '+ myListAttachFileName +' deleted Successfully!');
            },  
            error: function(data) {  
                alert('Error Occurred, this attachment file has not been deleted from the List!');  
            }
        }); 

    } 
    else {
        
        console.log(' You pressed cancel - SharePoint attachment file with ID:'+ myListOriginalID +' & name: '+ myListAttachFileName +' is not deleted.');

    } 

}

/* show data from the List on UpdateDelete Modal END */


/* Edit data on UpdateDelete Modal START */

function EditListItems(event, index) {

    debugger;
    // alert("Entered inside EditListItemsModal() function!");

    // This will target the element <i> tag inside the triggered <a> tag
    // var myeditBtnInsideID = event.target.id; 
    // This will target the current element <a> tag that has been triggred
    var myeditBtnID = event.currentTarget.id;
    
    // attach-remove1 - This regular expression will remove "attach-remove" from this 'attach-remove1' string and give output as 1
    // var myeditBtnIndexValue = myeditBtnID.match(/\d+/)[0];
    var myeditBtnIndexValue = index;
 
    $('#'+'modal-stop-edit-index-'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
    $('#'+'modal-edit-index-'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
    $('#'+'preview-attachments-UpDelModal'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");

    // $('#'+'modal-edit-index-'+myeditBtnIndexValue).click(function(){
        $('#'+'myDemoPageUpDelModalTitle'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        $('#'+'myUpDelModalTitle'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");

        $('#'+'myDemoPageUpDelModalDes'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        $('#'+'myUpDelModalDes'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");

        $('#'+'myDemoPageUpDelModalDept'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        $('#'+'myUpDelModalDept'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");

        $('#'+'myDemoPageUpDelModalUserName'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        $('#'+'myUpDelModalUserName'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        $('#'+'myDemoPageUpDelModalUserNamePP'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");

        $('#'+'modal-update-index-'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        $('#'+'upload-box-UpDelModal'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");

        $('.'+'close-btn-ival-'+myeditBtnIndexValue).toggleClass("modal-inputs-hidden");
        
    // });

}

/* Edit data on UpdateDelete Modal END */


/* For attachment preview before uploading the attachments to the Sharepoint List START */

// global variables
var updateAttachments = []; // Array to store the file objects
var myNewUpdateAttachments = [];
var updateGlobalIndex;

// $(document).ready(function () {

    // Function to handle file selection event in update modal
    function updateModalAttachUpload(event, index) {
        // alert("**********************");
        debugger
        updateGlobalIndex = index;
        var updatefiles = event.target.files; // Get the selected files

            // Iterate through each file
            for (var i = 0; i < updatefiles.length; i++) {

                var file = updatefiles[i];
                
                // Check if the file already exists in preview attachments array
                var isDuplicate = updateAttachments.some(function (currentAttachment) {
                    return currentAttachment.name === file.name && currentAttachment.size === file.size;
                });
                
                if (!isDuplicate) {
                    updateAttachments.push(file); // Add the file object to the array
                }

                // Check if the file already exists in List attachments array
                var isListDuplicate = updateDelItemsListAttachments[updateGlobalIndex].some(function (currentListAttachment) {
                    return currentListAttachment.FileName === file.name;
                });

                if (isListDuplicate) {
                    // if the current file object is duplicate then use filter and remove this file object from preview attachments array
                    updateAttachments = updateAttachments.filter(function(currentListAttachment) {
                        return currentListAttachment.name !== file.name && currentListAttachment.size !== file.size; 
                    });
                }

            }

            showUpdateAttachmentPreview(updateAttachments); // Show attachment preview

    }
// });

// Function to show attachment preview
function showUpdateAttachmentPreview(updateAttachments) {

    debugger
    var updateAttachPreviewHTML = "";

    // Iterate through each attachment
    for (var i = 0; i < updateAttachments.length; i++) {

        var file = updateAttachments[i];

        // Append the div to the container element
        updateAttachPreviewHTML += '  <div class="update-attach-preview">' +
                                    '<span>' + file.name + '</span>' +
                                    '<i class="fa fa-times-circle attach-remove-btn" aria-hidden="true" id="attach-remove' + i + 
                                    '" onclick="handleRemoveButtonClickInUpdate(event, '+ i +')"></i>' +
                                '</div>'; 

    }

    // Clear previous previews
    $( '#preview-attachments-UpDelModal' + updateGlobalIndex ).empty(); 
    $( '#preview-attachments-UpDelModal' + updateGlobalIndex ).append(updateAttachPreviewHTML);
    
    myNewUpdateAttachments = updateAttachments;
    
}

function handleRemoveButtonClickInUpdate(event, index) {

    debugger
    var myUpdateRemoveButtonID = event.target.id;
    $('#' + myUpdateRemoveButtonID).closest('.update-attach-preview').remove(); // Find the closest attachment preview element and remove it

    if (index !== -1) {
        delete updateAttachments[index]; // Remove the file object from the attachments array
    }
    updateAttachments = updateAttachments.filter(function(_, indexvalue) {
        return indexvalue !== index;
    });

    showUpdateAttachmentPreview(updateAttachments);
    
}

/* For attachment preview before uploading the attachments to the Sharepoint List END */


var myListItemCurrentID = "";

function UpdateListItems(event,index) {

    debugger;
    // alert("Entered inside UpdateListItems() function!");

    myListItemCurrentID = event.currentTarget.getAttribute("data-custom-list-id");

    var updateConfirmDialogBox = confirm("Do you want to update this rows's data into the SharePoint List ?");

    if (updateConfirmDialogBox == true) {
        
        var updateTitle = $("#myDemoPageUpDelModalTitle"+index).val();
        var updateDes = $("#myDemoPageUpDelModalDes"+index).val();
        var updateDept = $("#myDemoPageUpDelModalDept"+index).val();
        var updateUserName = $("#myDemoPageUpDelModalUserName"+index).val();

        // SharePoint REST endpoint URL
        var restEndpointPostUpdate = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('TemplateDetails')/items/getbyid("+ myListItemCurrentID +")";
        // SharePoint metadata type - List name
        var updateListName = "SP.Data.TemplateDetailsListItem";

        $.ajax({  
            url: restEndpointPostUpdate,  
            type: "POST",    
            headers: {  
                "accept": "application/json;odata=verbose",  
                "X-RequestDigest": $("#__REQUESTDIGEST").val(),  
                "content-Type": "application/json;odata=verbose",  
                "IF-MATCH": "*",  
                "X-HTTP-Method": "MERGE" 
            },
            data: JSON.stringify({
                __metadata: {
                    type: updateListName,
                },
                Title: updateTitle,
                Description: updateDes,
                Department: updateDept,
                UserName: updateUserName,
            }),  
            success: onUpdateSuccess,  
            error: function(data) {  
                alert('Error Occurred, this item has not been updated in the List!');  
            }
        }); 

    } 
    else {
        
        console.log(' You pressed cancel - SharePoint list item with ID:'+ myListItemCurrentID +' is not updated.');

    } 

}

function onUpdateSuccess(data) {
    debugger
    
    // alert('SharePoint list item with ID:'+ myListItemCurrentID +' Updated Successfully!');

    // var itemId = data.d.Id;
    uploadUpdatedAttach(myListItemCurrentID); // Call the function to upload attachment

}

function uploadUpdatedAttach(myListItemCurrentID) {
    debugger

    // Buffer used to get attachment data
    var GetImageBuffer = function (AttachData) {
        debugger
        var deferred = $.Deferred();
        var reader = new FileReader();

        reader.onload = function (e) {
            deferred.resolve(e.target.result);
        }

        reader.onerror = function (e) {
            deferred.reject(e.target.error);
        }

        reader.readAsArrayBuffer(AttachData);
        return deferred.promise();
    };

    if (myNewUpdateAttachments.length > 0) {
        debugger

        var attachmentCount = myNewUpdateAttachments.length;
        var uploadedCount = 0;

        $.each(myNewUpdateAttachments, function (index, value) {
            GetImageBuffer(value).then(function (buffer) {
                var OrginalFileName = value.name;
                var ModifiedFileName = OrginalFileName.replace(/[^.a-zA-Z0-9]/ig, "");
                $.ajax({
                    url: _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getbytitle('TemplateDetails')/items(" + myListItemCurrentID + ")/AttachmentFiles/add( FileName='" + ModifiedFileName + "')",
                    method: 'POST',
                    data: buffer,
                    async: false,
                    processData: false,
                    headers:
                    {
                        "Accept": "application/json;odata=verbose",
                        "content-type": "application/json;odata=verbose",
                        "X-RequestDigest": $("#__REQUESTDIGEST").val()
                    },
                    success: function (data) {
                        uploadedCount++;
                        alert(" Attachment No: " + uploadedCount + " uploaded successfully! ");
                        if (uploadedCount === attachmentCount) {
                            alert('All attachments uploaded successfully.');
                            alert('SharePoint list item with ID:'+ myListItemCurrentID +' Updated Successfully!');
                            // alert("Item attachments added to the SharePoint list successfully!");
                            // // Clear the array
                            updateAttachments = [];
                            myNewUpdateAttachments = [];
                        }
                    },
                    error: function (data) {

                        if (data.status === 400) {
                            var response = data.responseJSON;
                            // if (response && response.error && response.error.message && response.error.message.value === "The specified name is already in use.") {  
                            if (response.error.message.value === "The specified name is already in use.\n\nThe document or folder name was not changed.  To change the name to a different value, close this dialog and edit the properties of the document or folder.") {
                                // Handle the case where the data already exists in the list
                                alert("Attachment file already exists in the list.");
                                attachmentCount--;
                            } 
                            else {
                                // Handle other types of 400 errors
                                alert("Some Error While Uploading Attachment!");
                                console.log(data);
                                console.log(JSON.stringify(data));
                                alert(JSON.stringify(data));
                            }
                        } 
                        else {
                            // Handle other types of errors
                            alert("Some Error While Uploading Attachment!");
                            console.log(data);
                            console.log(JSON.stringify(data));
                            alert(JSON.stringify(data));
                        }
                        // alert('Some Error While Uploading Attachment!');
                        // console.log(data);
                        // alert(JSON.stringify(data));
                    }
                });
            });
        });
    }
    else {
        // No file selected, directly call the success function
        alert("Item added to the SharePoint list successfully Without Attachment!");
    }

}

/* Update (PUT/MERGE) data into the List -----END----- */

/* Delete data from the List -----START----- */

function DeleteListItems(event,index) {

    debugger;
    // alert("Entered inside DeleteListItems() function!");

    // var customListId = $(event.currentTarget).data("custom-list-id");
    var myListItemCurrentID = event.currentTarget.getAttribute("data-custom-list-id");
    var trModalID = "modal-tr-index-"+ index;

    var deleteConfirmDialogBox = confirm("Do you want to delete this item from the SharePoint List ?");

    if (deleteConfirmDialogBox == true) {
    
        // SharePoint REST endpoint URL
        var restEndpointPostDelete = _spPageContextInfo.webAbsoluteUrl + "/_api/web/lists/getByTitle('TemplateDetails')/items/getbyid("+ myListItemCurrentID +")";

        $.ajax({  
            url: restEndpointPostDelete,  
            type: "POST",    
            headers: {  
                "Accept": "application/json;odata=verbose",  
                "X-Http-Method": "DELETE",  
                "X-RequestDigest": $("#__REQUESTDIGEST").val(),  
                "If-Match": "*"  
            },  
            success: function(data) {  
                alert('SharePoint list item with ID:'+ myListItemCurrentID +' deleted Successfully!');
                $('#'+ trModalID).remove();
            },  
            error: function(data) {  
                alert('Error Occurred, this item has not been deleted from the List!');  
            }
        }); 

    } 
    else {
        
        console.log(' You pressed cancel - SharePoint list item with ID:'+ myListItemCurrentID +' is not deleted.');

    } 

}

/* Delete data from the List -----END----- */

$(document).ready(function() { 

    // we call the function to make it run when DOM is fully loaded
    // GetListItems();
    // AppendUpdateDeleteModal();

    $('input.posted-by-radio-btn[type="radio"]').change(function() {
        var selectedValue = $('input.posted-by-radio-btn[name="options"]:checked').val();
        console.log(selectedValue);

        if(selectedValue === "CustomName") {
            $("#peoplePickerDiv").hide();
            $("#myDemoPageModalUserName").show();
        }
        if(selectedValue === "PeoplePicker") {
            $("#peoplePickerDiv").show();
            $("#myDemoPageModalUserName").hide();
        }

    });



});

