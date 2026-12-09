// API_ID is set in the Knack JavaScript box (kept out of GitHub).
// API_Key is set in the Knack JavaScript box (kept out of GitHub).



var Values_all = [];
var Values_all_Roman = [];
var Values_all_Verticals = [];
var Values_all_Aluminium = [];
var Values_all_Faux = [];
var Values_all_pGlide = [];

var Values_all_pGlideTrack = [];
var LoadAllData = 14;
var Loaded = 0;

var _curtainLab = [];
var _installLab = [];

$(document).on('knack-form-submit.view_986', function (event, view, record) {
    $(".close-modal").trigger("click");
    Knack.views["view_179"].model.fetch();


});

function getLabour() {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_31/records?page=1&rows_per_page=1000',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            _curtainLab = response.records;

        }
    });

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_32/records?page=1&rows_per_page=1000',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            _installLab = response.records;

        }
    });
}

getLabour();
//$("#kn-loading-spinner").html("<b style='margin-left: -200px;color: #1276BC;font-size: 30px;'>Loading Data, please wait.</b>");

function fetchingData() {
    if (Knack.getUserAttributes().id != undefined) {
        //Knack.showSpinner();
    }
    if (Loaded == LoadAllData) {
        Knack.hideSpinner();
    }
    else {
        setTimeout(function () { fetchingData() }, 1000);
    }

}
fetchingData();

var Track_Cost_Matrix = [];
var urlTrackCostMatrix = 'https://us-api.knack.com/v1/objects/object_45/records?page=1&rows_per_page=1000&sort_field=field_425&sort_order=asc&_=1529923155630'

var B_Type = "";

var CurrentViewId = "";
var BVT = "";

var VerticalTrackCost = [];
var VerticalBladeCost = [];

setTimeout(function () {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_51/records?page=1&rows_per_page=1000&sort_field=field_517&sort_order=desc&_=1553238485453',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            VerticalTrackCost = response.records;
            Loaded++; console.log(Loaded);
        }
    });
}, 100);
setTimeout(function () {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_52/records?page=1&rows_per_page=1000&sort_field=field_523&sort_order=desc&_=1553238485453',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            VerticalBladeCost = response.records;
            Loaded++; //console.log(Loaded);
        }
    });
}, 200);
var Values_all_VeriShades = [];
function getVarishades(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_57/records?page=' + page + '&rows_per_page=1000&sort_field=field_630&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_VeriShades.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                getVarishades(page + 1);
            }
            else {
                console.log(Values_all_VeriShades, 'shades');
                Loaded++; console.log(Loaded);
            }
        }

    });
}
//getVarishades();
setTimeout(function () { getVarishades('1') }, 1000);

function getTrackCostMatrix(page) {
    $.ajax({
        url: urlTrackCostMatrix.replace('page=1', 'page=' + page.toString()),
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Track_Cost_Matrix.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                getTrackCostMatrix(page + 1);
            }
            else {
                console.log(Track_Cost_Matrix);
                Loaded++; console.log(Loaded);
            }
        }

    });
}
setTimeout(function () { getTrackCostMatrix(1) }, 1500);


$("select[name=field_353]").live("click", function () {
    var options_BCT = $('#' + CurrentViewId + '_celleditor-field_353').find("option");
    for (var x = 1; x < options_BCT.length; x++) {
        // $(options_BCT[x]).hide();
    }

    if (B_Type.toLowerCase() == "Verticals".toLowerCase() || B_Type.toLowerCase() == "Vertical Track".toLowerCase() || B_Type.toLowerCase() == "Vertical Blades".toLowerCase()) {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Face Fit 95mm Bkt" || $(options_BCT[x]).val() == "Face Fit Ext Bkt"
                || $(options_BCT[x]).val() == "Top Fix Bkt" || $(options_BCT[x]).val() == "Top Fix Ext")
                $(options_BCT[x]).show();
            else {
                $(options_BCT[x]).remove();
            }
        }
    }
    else if (B_Type.toLowerCase() == "Aluminium venetians".toLowerCase()) {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Swing Top Fix" || $(options_BCT[x]).val() == "Swing Face Fit")
                $(options_BCT[x]).show();
            else {
                $(options_BCT[x]).remove();
            }
        }
    }
    else if (B_Type.toLowerCase() == "Fauxwood venetians".toLowerCase()) {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Std Top Fix" || $(options_BCT[x]).val() == "Std Face Fix" || $(options_BCT[x]).val() == "Spring Top Fix" || $(options_BCT[x]).val() == "Spring Face Fix")
                $(options_BCT[x]).show();
            else {
                $(options_BCT[x]).remove();
            }
        }
    }
    else if (B_Type == "Panel glides") {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Wand")
                $(options_BCT[x]).show();
            else {
                $(options_BCT[x]).remove();
            }
        }
    }
    /*
else if (B_Type == "Veri Shades") {

    for (var x = 1; x < options_BCT.length; x++) {
        if ($(options_BCT[x]).val() == "Wand")
            $(options_BCT[x]).show();
        else {
            $(options_BCT[x]).remove();
        }
    }
}
*/
});

$("table tr td.field_353").live("click", function () {
    B_Type = $.trim($(this).siblings(".field_145").text());

    CurrentViewId = $(this).parent().parent().parent().parent().parent().attr("id");

});

function UpdateReordCurtain(record, needRef) {

    var QuoteId = location.href.split('/')[location.href.split('/').length - 2];
    var data = {};
    data.field_220 = [];
    data.field_220.push(QuoteId);

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + record.id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            if (needRef) {
                $(".close-modal").trigger("click");

            }
        }

    });

}

var FirsttimeOpen = 0;
var WindowInRoom = "";
var CNumber = "";
var Room = "";
var CurtainRecord;
var SelectionIsSameTrack = "";
$(document).on('knack-record-create.view_174', function (event, view, record) {

    isShowBlind = 1;
    WindowInRoom = record.field_371;
    CNumber = record.field_372;
    Room = record.field_122;
    CurtainRecord = record;
    if (record.field_372 == "Double" && FirsttimeOpen == 0) {
        UpdateReordCurtain(record, false);
        FirsttimeOpen = FirsttimeOpen + 1;

        SelectionIsSameTrack = record.field_441;

        var Idfield = location.href.split('/')[location.href.split('/').length - 2];
        console.log('#quotes/quote-details/' + Idfield + '/add-room-curtain/' + Idfield + '/');
        location.href = '#quotes/quote-details/' + Idfield + '/add-room-curtain/' + Idfield + '/';

    }
    else if (record.field_372 == "Triple" && FirsttimeOpen < 2) {
        UpdateReordCurtain(record, false);
        FirsttimeOpen = FirsttimeOpen + 1;

        var Idfield = location.href.split('/')[location.href.split('/').length - 2];
        location.href = '#quotes/quote-details/' + Idfield + '/add-room-curtain/' + Idfield + '/';
    }
    else {
        $("#view_174").hide();
        FirsttimeOpen = 0;
        WindowInRoom = "";
        CNumber = "";
        Room = "";
        UpdateReordCurtain(record, true);

    }


});
$("#view_174-field_372").live("change", function () {
    if ($(this).val() != "Single") {
        $("#view_174 button").html("Next");
    }
    else {
        $("#view_174 button").html("Submit");
    }
})

$(document).on('knack-view-render.view_174', function (event, view, data) {
    try {
        setTimeout(function () {
            try {
                document.getElementById('view_174-field_252').value = $(".field_164 .kn-detail-body span span").attr("class");
                $("#view_174-field_252").trigger("liszt:updated");
            }
            catch (err) { }
        }, 2000);
        try {
            document.getElementById('view_174-field_121').value = "Curtain";
            $("#view_174-field_121").trigger("liszt:updated");
            $("#view_174-field_121").attr("disabled", "disabled");
        }
        catch (err) {

        }
        if (FirsttimeOpen == 0) {
            SelectionIsSameTrack = "";
            document.getElementById('view_174-field_373').value = "Main Drape";
            $("#view_174-field_373").trigger("liszt:updated");
            $("#view_174-field_373").attr("disabled", "disabled");
        }
        else if (FirsttimeOpen == 1) {
            console.log(CurtainRecord);
            $("#field_122").val(Room);
            $("#field_122").attr("disabled", "disabled");
            document.getElementById('view_174-field_373').value = "2nd Curtain";
            $("#view_174-field_373").trigger("liszt:updated");
            $("#view_174-field_373").attr("disabled", "disabled");

            try {
                document.getElementById('view_174-field_371').value = WindowInRoom;
                $("#view_174-field_371").trigger("liszt:updated");

                $("#view_174-field_371").attr("disabled", "disabled");
            }
            catch (err) { }
            document.getElementById('view_174-field_372').value = CNumber;
            $("#view_174-field_372").trigger("liszt:updated");
            $("#view_174-field_372").attr("disabled", "disabled");

            if (CNumber == "Triple") {
                $("#view_174 button").html("Next");
            }
            AutoFillCurtailValues();
            if (SelectionIsSameTrack == "Yes") {
                $("#kn-input-field_437").hide();
                $("#kn-input-field_441").hide();
                $("#kn-input-field_205").hide();
                $("#kn-input-field_140").hide();
                $("#kn-input-field_141").hide();
                $("#kn-input-field_156").hide();
                $("#kn-input-field_143").hide();
                $("#kn-input-field_144").hide();
            }
            else {
                $("#view_174-field_441").val("No");
                $("#kn-input-field_441").attr("style", "visibility: hidden;height: 0px;position: absolute;");
            }
        }
        else if (FirsttimeOpen == 2) {
            $("#field_122").val(Room);
            $("#field_122").attr("disabled", "disabled");

            document.getElementById('view_174-field_373').value = "3rd Curtain";
            $("#view_174-field_373").trigger("liszt:updated");

            document.getElementById('view_174-field_371').value = WindowInRoom;
            $("#view_174-field_371").trigger("liszt:updated");
            document.getElementById('view_174-field_372').value = CNumber;
            $("#view_174-field_372").trigger("liszt:updated");

            $("#view_174-field_371").attr("disabled", "disabled");
            $("#view_174-field_372").attr("disabled", "disabled");
            $("#view_174-field_373").attr("disabled", "disabled");
            AutoFillCurtailValues();

            if (SelectionIsSameTrack == "Yes") {
                $("#kn-input-field_437").hide();
                $("#kn-input-field_441").hide();
                $("#kn-input-field_205").hide();
                $("#kn-input-field_140").hide();
                $("#kn-input-field_141").hide();
                $("#kn-input-field_156").hide();
                $("#kn-input-field_143").hide();
                $("#kn-input-field_144").hide();
            }
            else {
                $("#view_174-field_441").val("No");
                $("#kn-input-field_441").attr("style", "visibility: hidden;height: 0px;position: absolute;");
            }
        }
    }
    catch (err) { }
});


function AutoFillCurtailValues() {
    $("#view_174-field_405").val(CurtainRecord.field_405);
    $("#view_174-field_147").val(CurtainRecord.field_147);

    $("#view_174-field_125").val(CurtainRecord.field_125);

    $("#field_149").val(CurtainRecord.field_149);
    $("#field_954").val(CurtainRecord.field_954);
    $("#field_133").val(CurtainRecord.field_133);
    $("#field_134").val(CurtainRecord.field_134);
    $("#field_135").val(CurtainRecord.field_135);
    $("#field_136").val(CurtainRecord.field_136);
    $("#view_174-field_137").val(CurtainRecord.field_137);
    $("#field_138").val(CurtainRecord.field_138);
    $("#field_139").val(CurtainRecord.field_139);
    $("#field_150").val(CurtainRecord.field_150);
    $("#field_953").val(CurtainRecord.field_953);

    $("#view_174-field_146").val(CurtainRecord.field_146);



    $("#field_214").val(CurtainRecord.field_214);


    $("#view_174-field_229").val(CurtainRecord.field_229);
    $("#field_215").val(CurtainRecord.field_215);




    setTimeout(function () {
        try {
            document.getElementById('view_174-field_199').value = CurtainRecord.field_199_raw[0].id;
            $("#view_174-field_199").trigger("liszt:updated");
        }
        catch (err) { }
        try {
            document.getElementById('view_174-field_367').value = CurtainRecord.field_367_raw[0].id;
            $("#view_174-field_367").trigger("liszt:updated");

        }
        catch (err) { }
        try {
            document.getElementById('view_174-field_205').value = CurtainRecord.field_205_raw[0].id;
            $("#view_174-field_205").trigger("liszt:updated");
        }
        catch (err) { }

        $("#view_174-field_140").val(CurtainRecord.field_140);

        $("#view_174-field_141").val(CurtainRecord.field_141);
        $("#view_174-field_156").val(CurtainRecord.field_156);
        $("#view_174-field_143").val(CurtainRecord.field_143);

        setTimeout(function () {
            $("#view_174-field_144").val(CurtainRecord.field_144);
        }, 100);
        try {
            document.getElementById('view_174-field_206').value = CurtainRecord.field_206_raw[0].id;
            $("#view_174-field_206").trigger("liszt:updated");
            document.getElementById('view_174-field_207').value = CurtainRecord.field_207_raw[0].id;
            $("#view_174-field_207").trigger("liszt:updated");
        }
        catch (err) { }

    }, 2000);



}


$(document).on('knack-view-render.view_233', function (event, view, data) {

    document.getElementById('view_233-field_121').value = "Blind";
    $("#view_233-field_121").trigger("liszt:updated");

    $("#view_233-field_349").chosen().change(function () {

        BVT = $.trim($(this).val());


        var options_BCT = $('#view_233-field_350').find("option");
        //for (var x = 1; x < options_BCT.length; x++) {
        //    $(options_BCT[x]).hide();
        //}
        if (BVT == "Low Profile") {

            for (var x = 1; x < options_BCT.length; x++) {
                //if ($(options_BCT[x]).val() == "Opti M3" || $(options_BCT[x]).val() == "Opti M1-S" || $(options_BCT[x]).val() == "Opti X-Series" || $(options_BCT[x]).val() == "Opti Somfy" || $(options_BCT[x]).val() == "Opti Becker")
                $(options_BCT[x]).show();
            }

        }

        else if (BVT == "40mm with Insert") {
            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "White")
                    $(options_BCT[x]).show();
            }
        }

    });

    if (isNext == 1) {
        setTimeout(function () {


            $("#field_122").val(BlindRecord.field_122);

            $("#view_233-field_145").val(BlindRecord.field_145);
            $("#view_233-field_145").trigger("change");



            var BlindType = BlindRecord.field_145;
            var BlindPos = BlindRecord.field_501;

            if (BlindType == "Linked Rollers 2" && BlindPos == 1
                || BlindType == "Linked Rollers 3" && (BlindPos == 1 || BlindPos == 2)
                || BlindType == "Linked Rollers 4" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3)) {

                $("#view_233-field_501").val((parseInt(BlindPos) + 1).toString());
                $("#kn-input-field_501").show();

            }
            else
                if (BlindType == "DBL ROLL LNK 2" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3)
                    || BlindType == "DBL ROLL LNK 3" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3 || BlindPos == 4 || BlindPos == 5)
                    || BlindType == "DBL ROLL LNK 4" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3 || BlindPos == 4 || BlindPos == 5 || BlindPos == 6 || BlindPos == 7)) {

                    $("#view_233-field_501").val((parseInt(BlindPos) + 1).toString());
                    $("#kn-input-field_501").show();

                    /*
                    if (BlindRecord.field_486 != "Front Roller") {
                        $("#view_233-field_501").val((parseInt(BlindPos) + 1).toString());
                        $("#kn-input-field_501").show();
                    }
                    else {
                        $("#view_233-field_501").val((parseInt(BlindPos)).toString());
                        $("#kn-input-field_501").show();
                    }

                    */
                    if (BlindRecord.field_486 == "Back Roller") {
                        $("#view_233-field_486").val("Front Roller");
                    }
                    else {
                        $("#view_233-field_486").val("Back Roller");
                    }

                }
                else {
                    $("#view_233-field_486").val("Back Roller");

                }
            if (BlindType == "Linked Rollers 3" && (BlindPos == 1)
                || BlindType == "Linked Rollers 4" && (BlindPos == 1 || BlindPos == 2)) {

                $("#view_233 .kn-button").html('Next');

            }
            else if (BlindType == "DBL ROLL LNK 2" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3)
                || BlindType == "DBL ROLL LNK 3" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3 || BlindPos == 4 || BlindPos == 5)
                || BlindType == "DBL ROLL LNK 4" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3 || BlindPos == 4 || BlindPos == 5 || BlindPos == 6 || BlindPos == 7)) {

                $("#view_233 .kn-button").html('Next');

            }
            else {
                $("#view_233 .kn-button").html('Submit');

            }

            $("#view_233-field_486").attr("disabled", true);
            $("#view_233-field_145").attr("disabled", true);

            $("#view_233-field_125").val(BlindRecord.field_125);
            $("#field_149").val(BlindRecord.field_149);
            $("#field_954").val(BlindRecord.field_954);

            $("#field_134").val(BlindRecord.field_134);
            $("#field_133").val(BlindRecord.field_133);
            $("#view_233-field_137").val(BlindRecord.field_137);

            $("#field_150").val(BlindRecord.field_150);
            $("#field_953").val(BlindRecord.field_953);
            $("#field_138").val(BlindRecord.field_138);
            $("#field_139").val(BlindRecord.field_139);

            document.getElementById('view_233-field_249').value = BlindRecord.field_249;
            $("#view_233-field_249").trigger("liszt:updated");
            document.getElementById('view_233-field_360').value = BlindRecord.field_360;
            $("#view_233-field_360").trigger("liszt:updated");

            $("#view_233-field_253").val(BlindRecord.field_253);


            $("#view_233-field_254").val(BlindRecord.field_254);
            $("#view_233-field_335").val(BlindRecord.field_335);
            $("#view_233-field_255").val(BlindRecord.field_255);
            $("#view_233-field_256").val(BlindRecord.field_256);
            $("#view_233-field_257").val(BlindRecord.field_257);
            $("#view_233-field_258").val(BlindRecord.field_258);
            $("#view_233-field_259").val(BlindRecord.field_259);
            $("#view_233-field_260").val(BlindRecord.field_260);
            $("#view_233-field_261").val(BlindRecord.field_261);
            $("#field_277").val(BlindRecord.field_277);
            /*
            BlindRecord = {};
            */
        }, 100);
    }
});

$("table tr td.field_350").live("click", function () {
    BVT = $.trim($(this).parent().find(".field_349").text());

    CurrentViewId = $(this).parent().parent().parent().parent().parent().attr("id");

    setTimeout(function () {
        var options_BCT = $('#' + CurrentViewId + '_celleditor-field_350').find("option");
        for (var x = 1; x < options_BCT.length; x++) {
            $(options_BCT[x]).hide();
        }
        if (BVT == "Low Profile") {

            for (var x = 1; x < options_BCT.length; x++) {
                //if ($(options_BCT[x]).val() == "Opti M3" || $(options_BCT[x]).val() == "Opti M1-S" || $(options_BCT[x]).val() == "Opti X-Series" || $(options_BCT[x]).val() == "Opti Somfy" || $(options_BCT[x]).val() == "Opti Becker")
                $(options_BCT[x]).show();
            }
        }

        else if (BVT == "40mm with Insert") {

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "White")
                    $(options_BCT[x]).show();
            }
        }
        else if (BVT == "Decorative Rnd Finial" || BVT == "Decorative Flat Finial") {

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "White"
                    || $(options_BCT[x]).val() == "Birch White"
                    || $(options_BCT[x]).val() == "Black"
                    || $(options_BCT[x]).val() == "Stain"
                    || $(options_BCT[x]).val() == "Brass")
                    $(options_BCT[x]).show();
            }
        }
        else if (BVT == "Standard") {

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "White"
                    || $(options_BCT[x]).val() == "Birch White"
                    || $(options_BCT[x]).val() == "Black"
                    || $(options_BCT[x]).val() == "Grey")
                    $(options_BCT[x]).show();
            }
        }

        else if (BVT == "Cube") {

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "White"
                    || $(options_BCT[x]).val() == "Birch White"
                    || $(options_BCT[x]).val() == "Black"
                    || $(options_BCT[x]).val() == "Grey"
                    || $(options_BCT[x]).val() == "Clear Anodised")
                    $(options_BCT[x]).show();
            }
        }

    }, 1000);
});

$("table tr td.field_258").live("click", function () {

    B_Type = $.trim($(this).siblings(".field_145").text());
    CurrentViewId = $(this).parent().parent().parent().parent().parent().attr("id");

    setTimeout(function () {
        var options_BCT = $('#' + CurrentViewId + '_celleditor-field_258').find("option");
        for (var x = 1; x < options_BCT.length; x++) {
            $(options_BCT[x]).hide();
        }
        if (B_Type == "DBL ROLL LNK 2" || B_Type == "DBL ROLL LNK 3" || B_Type == "DBL ROLL LNK 4" || B_Type == "Rollers" || B_Type == "Roman Blinds" || B_Type == "Double Rollers" || B_Type == "Linked Rollers 2" || B_Type == "Linked Rollers 3" || B_Type == "Linked Rollers 4") {

            for (var x = 1; x < options_BCT.length; x++) {
                //if ($(options_BCT[x]).val() == "Opti M3" || $(options_BCT[x]).val() == "Opti M1-S" || $(options_BCT[x]).val() == "Opti X-Series" || $(options_BCT[x]).val() == "Opti Somfy" || $(options_BCT[x]).val() == "Opti Becker")
                $(options_BCT[x]).show();
            }
        }

        else if (B_Type == "Verticals" || B_Type == "Fauxwood venetians" || B_Type == "Aluminium venetians" || B_Type == "Vertical Track" || B_Type == "Vertical Blades") {

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Right" || $(options_BCT[x]).val() == "Left")
                    $(options_BCT[x]).show();
            }
        }
        else if (B_Type == "Panel glides") {

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Wand")
                    $(options_BCT[x]).show();
                else {
                    $(options_BCT[x]).remove();
                }
            }
        }
        else if (B_Type == "Veri Shades") {

            for (var x = 1; x < options_BCT.length; x++) {
                $(options_BCT[x]).show();
            }
        }
    }, 1000);
});

$("table tr td.field_253").live("click", function () {
    B_Type = $.trim($(this).siblings(".field_145").text());

    CurrentViewId = $(this).parent().parent().parent().parent().parent().attr("id");

    //setTimeout(function () {

    //}, 1);
});

$("select[name=field_253]").live("click", function () {
    var options_BCT = $('#' + CurrentViewId + '_celleditor-field_253').find("option");
    for (var x = 1; x < options_BCT.length; x++) {
        $(options_BCT[x]).hide();
    }
    if (B_Type == "DBL ROLL LNK 2" || B_Type == "DBL ROLL LNK 3" || B_Type == "DBL ROLL LNK 4" || B_Type == "Rollers" || B_Type == "Roman Blinds" || B_Type == "Double Rollers" || B_Type == "Linked Rollers 2" || B_Type == "Linked Rollers 3" || B_Type == "Linked Rollers 4") {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Opti M3" || $(options_BCT[x]).val() == "Opti M1-S" || $(options_BCT[x]).val() == "Opti X-Series" || $(options_BCT[x]).val() == "Opti Somfy" || $(options_BCT[x]).val() == "Opti Becker")
                $(options_BCT[x]).show();
        }
    }


    if (B_Type == "Aluminium venetians") {
        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Standard Wand Tilter" || $(options_BCT[x]).val() == "Magic Wand")
                $(options_BCT[x]).show();
        }
    }
    else if (B_Type == "Fauxwood venetians") {
        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Cord" || $(options_BCT[x]).val() == "Wand")
                $(options_BCT[x]).show();
        }
    }
    else if (B_Type == "Verticals" || B_Type == "Vertical Track" || B_Type == "Vertical Blades") {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Wand" || $(options_BCT[x]).val() == "Chain")
                $(options_BCT[x]).show();
        }
    } else if (B_Type == "Panel glides") {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Wand")
                $(options_BCT[x]).show();

        }
    }
    else if (B_Type == "Veri Shades") {

        for (var x = 1; x < options_BCT.length; x++) {
            $(options_BCT[x]).show();
        }
    }

});


$("#view_303_celleditor-field_345").live("click", function () {
    var options = $('#' + CurrentViewId + '_celleditor-field_345').find("option");


    if (B_Type == "Aluminium venetians") {
        for (var x = 1; x < options.length; x++) {
            if ($(options[x]).val() == "16mm"
                || $(options[x]).val() == "25mm"
                || $(options[x]).val() == "25mm S"
                || $(options[x]).val() == "25mm P"
                || $(options[x]).val() == "50mm")
                $(options[x]).attr("style", "display:block;");
            else
                $(options[x]).attr("style", "display:none;");
        }
    }
    else if (B_Type == "Fauxwood venetians") {
        for (var x = 1; x < options.length; x++) {
            if ($(options[x]).val() == "50mm" || $(options[x]).val() == "63mm")
                $(options[x]).attr("style", "display:block;");
            else
                $(options[x]).attr("style", "display:none;");
        }
    }
    else if (B_Type == "Verticals" || B_Type == "Vertical Track" || B_Type == "Vertical Blades") {

        for (var x = 1; x < options.length; x++) {
            if ($(options[x]).val() == "180mm" || $(options[x]).val() == "127mm" || $(options[x]).val() == "100mm" || $(options[x]).val() == "89mm")
                $(options[x]).attr("style", "display:block;");
            else
                $(options[x]).attr("style", "display:none;");
        }
    }
    else if (B_Type == "Veri Shades") {

        for (var x = 1; x < options.length; x++) {
            if ($(options[x]).val() == "180mm")
                $(options[x]).attr("style", "display:block;");
            else
                $(options[x]).attr("style", "display:none;");
        }
    }

});


$("table tr td.field_345").live("click", function () {
    CurrentViewId = $(this).parent().parent().parent().parent().parent().attr("id");

    B_Type = $.trim($("#" + CurrentViewId + " #" + $(this).closest("tr").attr("id")).find(".field_145").text());


    //console.log($(this).closest("tr").attr("id"), CurrentViewId, B_Type);

    setTimeout(function () {
        var options = $('#' + CurrentViewId + '_celleditor-field_345').find("option");

        if (B_Type == "Aluminium venetians") {
            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "16mm"
                    || $(options[x]).val() == "25mm"
                    || $(options[x]).val() == "25mm S"
                    || $(options[x]).val() == "25mm P"
                    || $(options[x]).val() == "50mm")
                    $(options[x]).attr("style", "display:block;");
                else
                    $(options[x]).attr("style", "display:none;");
            }
        }
        else if (B_Type == "Fauxwood venetians") {
            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "50mm" || $(options[x]).val() == "63mm")
                    $(options[x]).attr("style", "display:block;");
                else
                    $(options[x]).attr("style", "display:none;");
            }
        }
        else if (B_Type == "Verticals" || B_Type == "Vertical Track" || B_Type == "Vertical Blades") {

            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "180mm" || $(options[x]).val() == "127mm" || $(options[x]).val() == "100mm" || $(options[x]).val() == "89mm")
                    $(options[x]).attr("style", "display:block;");
                else
                    $(options[x]).attr("style", "display:none;");
            }
        }
        else if (B_Type == "Veri Shades") {

            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "180mm")
                    $(options[x]).attr("style", "display:block;");
                else
                    $(options[x]).attr("style", "display:none;");
            }
        }

    }, 1000);
});

//$("#view_227 .field_345").live("click", function () {
//    B_Type = $.trim($("#" + $(this).parent().attr("id")).find(".field_145").text());
//    setTimeout(function () {
//        var options = $('#view_227_celleditor-field_345').find("option");


//        if (B_Type == "Aluminium venetians") {
//            for (var x = 1; x < options.length; x++) {
//                if ($(options[x]).val() == "16mm" || $(options[x]).val() == "25mm" || $(options[x]).val() == "50mm")
//                    $(options[x]).attr("style", "display:block;");
//                else
//                    $(options[x]).attr("style", "display:none;");
//            }
//        }
//        else if (B_Type == "Fauxwood venetians") {
//            for (var x = 1; x < options.length; x++) {
//                if ($(options[x]).val() == "50mm" || $(options[x]).val() == "63mm")
//                    $(options[x]).attr("style", "display:block;");
//                else
//                    $(options[x]).attr("style", "display:none;");
//            }
//        }
//        else if (B_Type == "Verticals") {

//            for (var x = 1; x < options.length; x++) {
//                if ($(options[x]).val() == "127mm" || $(options[x]).val() == "100mm" || $(options[x]).val() == "89mm")
//                    $(options[x]).attr("style", "display:block;");
//                else
//                    $(options[x]).attr("style", "display:none;");
//            }
//        }
//    }, 1000);
//});


var B_Fabric = "";
var Values_All_Colors = [];
var ValuesColor_Current = [];

var CurtainFabricColors = [];
var CurtainFabricColors_Current = [];



$("#view_180_celleditor_field_367_chzn").live("focus", function () {
    var Obj = $("#view_180_celleditor-field_367").find("option");

    for (var y = 1; y < Obj.length; y++) {
        $(Obj[y]).attr("style", "display:none;");
    }
    for (var y = 1; y < Obj.length; y++) {

        for (var x = 0; x < CurtainFabricColors_Current.length; x++) {

            if (CurtainFabricColors_Current[x].id == $(Obj[y]).val()) {

                $(Obj[y]).attr("style", "display:block;");

            }
        }
    }
    //document.getElementById('view_180_celleditor-field_367').value = "";
    $("#view_180_celleditor-field_367").trigger("liszt:updated");
});

$("#view_180 .field_367").live("click", function () {
    var Ctext = $.trim($("#view_180 #" + $(this).parent().attr("id")).find(".field_199").text());

    CurtainFabricColors_Current = [];
    for (var x = 0; x < CurtainFabricColors.length; x++) {
        if (CurtainFabricColors[x].field_363_raw.length >= 1) {
            if (Ctext.replace(/ /g, '') == CurtainFabricColors[x].field_363_raw[0].identifier.replace(/ /g, '')) {
                CurtainFabricColors_Current.push(CurtainFabricColors[x]);
            }
        }
    }
    console.log(CurtainFabricColors_Current);

    //setTimeout(function () {
    //    var Obj = $("#view_180_celleditor-field_367").find("option");

    //    for (var y = 1; y < Obj.length; y++) {
    //        $(Obj[y]).attr("style", "display:none;");
    //    }
    //    for (var y = 1; y < Obj.length; y++) {
    //        for (var x = 0; x < CurtainFabricColors_Current.length; x++) {
    //            if (CurtainFabricColors_Current[x].id == $(Obj[y]).id) {

    //                $(Obj[y]).attr("style", "display:block;");

    //            }
    //        }
    //    }
    //    document.getElementById('view_180_celleditor-field_367').value = "";
    //    $("#view_180_celleditor-field_367").trigger("liszt:updated");
    //}, 1000);

});


$("#view_175_celleditor_field_367_chzn").live("focus", function () {
    var Obj = $("#view_175_celleditor-field_367").find("option");

    for (var y = 1; y < Obj.length; y++) {
        $(Obj[y]).attr("style", "display:none;");
    }
    for (var y = 1; y < Obj.length; y++) {

        for (var x = 0; x < CurtainFabricColors_Current.length; x++) {

            if (CurtainFabricColors_Current[x].id == $(Obj[y]).val()) {

                $(Obj[y]).attr("style", "display:block;");

            }
        }
    }
    //document.getElementById('view_180_celleditor-field_367').value = "";
    $("#view_175_celleditor-field_367").trigger("liszt:updated");

});

$("#view_175 .field_367").live("click", function () {

    var Ctext = $.trim($("#view_175 #" + $(this).parent().attr("id")).find(".field_199").text());

    CurtainFabricColors_Current = [];
    for (var x = 0; x < CurtainFabricColors.length; x++) {

        if (CurtainFabricColors[x].field_363_raw.length >= 1) {
            if (Ctext.replace(/ /g, '') == CurtainFabricColors[x].field_363_raw[0].identifier.replace(/ /g, '')) {
                CurtainFabricColors_Current.push(CurtainFabricColors[x]);
            }
        }
    }
    console.log(CurtainFabricColors_Current);

    //setTimeout(function () {
    //    var Obj = $("#view_180_celleditor-field_367").find("option");

    //    for (var y = 1; y < Obj.length; y++) {
    //        $(Obj[y]).attr("style", "display:none;");
    //    }
    //    for (var y = 1; y < Obj.length; y++) {
    //        for (var x = 0; x < CurtainFabricColors_Current.length; x++) {
    //            if (CurtainFabricColors_Current[x].id == $(Obj[y]).id) {

    //                $(Obj[y]).attr("style", "display:block;");

    //            }
    //        }
    //    }
    //    document.getElementById('view_180_celleditor-field_367').value = "";
    //    $("#view_180_celleditor-field_367").trigger("liszt:updated");
    //}, 1000);

});


$("#view_287_celleditor_field_367_chzn").live("focus", function () {
    var Obj = $("#view_287_celleditor-field_367").find("option");

    for (var y = 1; y < Obj.length; y++) {
        $(Obj[y]).attr("style", "display:none;");
    }
    for (var y = 1; y < Obj.length; y++) {

        for (var x = 0; x < CurtainFabricColors_Current.length; x++) {

            if (CurtainFabricColors_Current[x].id == $(Obj[y]).val()) {

                $(Obj[y]).attr("style", "display:block;");

            }
        }
    }
    //document.getElementById('view_180_celleditor-field_367').value = "";
    $("#view_287_celleditor-field_367").trigger("liszt:updated");
});

$("#view_287 .field_367").live("click", function () {

    var Ctext = $.trim($("#view_287 #" + $(this).parent().attr("id")).find(".field_199").text());

    CurtainFabricColors_Current = [];
    for (var x = 0; x < CurtainFabricColors.length; x++) {
        if (CurtainFabricColors[x].field_363_raw.length >= 1) {
            if (Ctext.replace(/ /g, '') == CurtainFabricColors[x].field_363_raw[0].identifier.replace(/ /g, '')) {
                CurtainFabricColors_Current.push(CurtainFabricColors[x]);
            }
        }
    }
    console.log(CurtainFabricColors_Current);

    //setTimeout(function () {
    //    var Obj = $("#view_180_celleditor-field_367").find("option");

    //    for (var y = 1; y < Obj.length; y++) {
    //        $(Obj[y]).attr("style", "display:none;");
    //    }
    //    for (var y = 1; y < Obj.length; y++) {
    //        for (var x = 0; x < CurtainFabricColors_Current.length; x++) {
    //            if (CurtainFabricColors_Current[x].id == $(Obj[y]).id) {

    //                $(Obj[y]).attr("style", "display:block;");

    //            }
    //        }
    //    }
    //    document.getElementById('view_180_celleditor-field_367').value = "";
    //    $("#view_180_celleditor-field_367").trigger("liszt:updated");
    //}, 1000);

});



$("#view_289 .field_360").live("click", function () {
    B_Fabric = $.trim($(this).closest("tr").find(".field_249").text());
    ValuesColor_Current = [];

    for (var x = 0; x < Values_All_Colors.length; x++) {
        console.log(B_Fabric.replace(/ /g, ''), Values_All_Colors[x].field_366.replace(/ /g, ''));
        if (B_Fabric.replace(/ /g, '') == Values_All_Colors[x].field_366.replace(/ /g, '')) {
            ValuesColor_Current.push(Values_All_Colors[x]);
        }
    }

    setTimeout(function () {

        var Obj = $("#view_289_celleditor-field_360").find("option");

        for (var y = 1; y < Obj.length; y++) {
            $(Obj[y]).attr("style", "display:none;");
        }
        for (var y = 1; y < Obj.length; y++) {
            for (var x = 0; x < ValuesColor_Current.length; x++) {
                if (ValuesColor_Current[x].field_359 == $(Obj[y]).html()) {

                    $(Obj[y]).attr("style", "display:block;");

                }
            }
        }
    }, 1000);
});
$("#view_227 .field_360").live("click", function () {
    B_Fabric = $.trim($(this).siblings(".field_249").text());
});

$(document).on('knack-view-render.view_233', function (event, view, data) {
    $("#view_233-field_121").attr("disabled", true);

    $("#view_233-field_249").chosen().change(function () {
        var SelectedValue = $(this).val();
        var Object = $("#view_233-field_249").find("option");

        for (var x = 1; x < Object.length; x++) {
            var v = $(Object[x]).val();
            if (v == SelectedValue) {

                B_Fabric = $(Object[x]).html();

                ValuesColor_Current = [];
                for (var z = 0; z < Values_All_Colors.length; z++) {

                    if (B_Fabric == Values_All_Colors[z].field_366) {
                        ValuesColor_Current.push(Values_All_Colors[z]);
                    }
                }

                var Obj = $("#view_233-field_360").find("option");

                for (var y = 1; y < Obj.length; y++) {
                    $(Obj[y]).attr("style", "display:none;");
                }

                for (var y = 1; y < Obj.length; y++) {
                    for (var z = 0; z < ValuesColor_Current.length; z++) {

                        if (ValuesColor_Current[z].field_359 == $(Obj[y]).html()) {

                            $(Obj[y]).attr("style", "display:block;");

                        }
                    }
                }

            }
        }



    });
});

$("#view_227_celleditor-field_360").live("focus , click", function () {
    // B_Fabric= $.trim($("#"+$(this).parent().attr("id")).find(".field_249").text());
    ValuesColor_Current = [];
    console.log(Values_All_Colors);
    for (var x = 0; x < Values_All_Colors.length; x++) {

        if (B_Fabric == Values_All_Colors[x].field_366) {
            ValuesColor_Current.push(Values_All_Colors[x]);
        }
    }

    var Obj = $("#view_227_celleditor-field_360").find("option");

    for (var y = 1; y < Obj.length; y++) {
        $(Obj[y]).attr("style", "display:none;");
    }

    for (var y = 1; y < Obj.length; y++) {
        for (var x = 0; x < ValuesColor_Current.length; x++) {

            if (ValuesColor_Current[x].field_359 == $(Obj[y]).html()) {

                $(Obj[y]).attr("style", "display:block;");

            }
        }
    }
    document.getElementById('view_227_celleditor-field_360').value = "";
    $("#view_227_celleditor-field_360").trigger("liszt:updated");
});


//field_366

var FindFabricNoNillValue = [];

function FetchFabricNoNillValue(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_34/records?page=' + page + '&rows_per_page=1000',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                FindFabricNoNillValue.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchFabricNoNillValue(page + 1);
            }
            else {
                console.log(CurtainFabricColors);
                Loaded++; console.log(Loaded);
            }
        }

    });
}
FetchFabricNoNillValue(1);
var isShowCur = 0;
var isShowBlind = 0;



$(document).on('knack-record-create.view_233', function (event, view, record) {
    isShowBlind = 1;

});
var isonScreen_92 = 0;
$(document).on('knack-scene-render.any', function (event, view, records) {
    totalRcdlength = 0;
    if ($("#kn-scene_92").is(":visible") == false) {
        isonScreen_92 = 0;
    }

});
$(document).on('knack-scene-render.scene_92', function (event, view, records) {
    if (isonScreen_92 == 0) {
        if (isShowBlind == 0)
            $("#view_261, #view_180, #view_175, #view_287, #view_179, #view_178").hide();
        else {
            isShowBlind = 0;
            $("#view_261, #view_180, #view_175, #view_287, #view_179, #view_178").show();
        }
        if (isShowBlind == 0)
            $("#view_290, #view_225, #view_264, #view_257, #view_227, #view_289, #view_303, #view_230").hide();
        else {
            isShowBlind = 0;
            $("#view_290, #view_225, #view_264, #view_257, #view_227, #view_289, #view_303, #view_230").show();
        }

        $("#view_226, #view_304, #view_259, #view_262").hide();
        $("#view_229, #view_305, #view_288 , #view_451 , #view_452").hide();
        isonScreen_92 = 1;
    }
});
$("table tr td.field_249").live("click", function () {
    B_Type = $.trim($(this).siblings(".field_145").text());

});

$("#view_289_celleditor_field_249_chzn").live("click", function () {

    //field_262  //Nil
    var Object = $("#view_289_celleditor_field_249_chzn ul.chzn-results").find("li");
    var object_select = $("#view_289_celleditor_field_249").find("option");;

    for (var x = 1; x < Object.length; x++) {
        $(Object[x]).hide();

        for (var y = 0; y < FindFabricNoNillValue.length; y++) {

            if (FindFabricNoNillValue[y].field_243 == $.trim($(Object[x]).html())
                && FindFabricNoNillValue[y].field_262 != "Nil") {
                $(Object[x]).show();
            }
        }
    }
});

$("#view_227_celleditor_field_249_chzn").live("click", function () {

    //field_262  //Nil
    if (B_Type == 'Roman Blinds') {
        var Object = $("#view_227_celleditor_field_249_chzn ul.chzn-results").find("li");
        var object_select = $("#view_227_celleditor_field_249").find("option");;

        for (var x = 1; x < Object.length; x++) {
            $(Object[x]).hide();

            for (var y = 0; y < FindFabricNoNillValue.length; y++) {


                if (FindFabricNoNillValue[y].field_243 == $.trim($(Object[x]).html())
                    && FindFabricNoNillValue[y].field_264 != "Nil") {
                    $(Object[x]).show();
                }
            }
        }
    }
});


function FetchCurtainFabricColors(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_42/records?page=' + page + '&rows_per_page=1000',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                CurtainFabricColors.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchCurtainFabricColors(page + 1);
            }
            else {
                FetchAllColors(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}

FetchCurtainFabricColors(1);
function FetchAllColors(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_41/records?page=' + page + '&rows_per_page=1000',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_All_Colors.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllColors(page + 1);
            }
            else {
                FetchAllcosts(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}


function FetchAllcosts(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_35/records?page=' + page + '&rows_per_page=1000&sort_field=field_274&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts(page + 1);
            }
            else {
                FetchAllcosts_Roman(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}

function FetchAllcosts_Roman(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_40/records?page=' + page + '&rows_per_page=1000&sort_field=field_329&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_Roman.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts_Roman(page + 1);
            }
            else {
                FetchAllcosts_Verticals(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}


function FetchAllcosts_Verticals(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_38/records?page=' + page + '&rows_per_page=1000&sort_field=field_318&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_Verticals.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts_Verticals(page + 1);
            }
            else {
                FetchAllcosts_Aluminium(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}



function FetchAllcosts_Aluminium(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_39/records?page=' + page + '&rows_per_page=1000&sort_field=field_324&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_Aluminium.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts_Aluminium(page + 1);
            }
            else {
                FetchAllcosts_Faux(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}


function FetchAllcosts_Faux(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_37/records?page=' + page + '&rows_per_page=1000&sort_field=field_312&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_Faux.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts_Faux(page + 1);
            }
            else {
                FetchAllcosts_pGlide(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}


function FetchAllcosts_pGlide(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_53/records?page=' + page + '&rows_per_page=1000&sort_field=field_529&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_pGlide.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts_pGlide(page + 1);
            }
            else {
                FetchAllcosts_pGlideTrack(1);
                Loaded++; console.log(Loaded);
            }
        }

    });
}

function FetchAllcosts_pGlideTrack(page) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_54/records?page=' + page + '&rows_per_page=1000&sort_field=field_541&sort_order=asc&_=1516594546508',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var rcd = response.records;
            for (var x = 0; x < rcd.length; x++) {
                Values_all_pGlideTrack.push(rcd[x]);
            }
            if (parseInt(response.current_page) < response.total_pages) {
                FetchAllcosts_pGlideTrack(page + 1);
            }
            else {
                console.log(Values_all_pGlideTrack);
                Loaded++; console.log(Loaded);
            }
        }

    });
}











function GetVerticalTrack(record, cellValue, recordID, viewId) {
    var Blind_Blade_Width = record.field_345;
    var Frame_Width = record.field_149.replace(/,/g, '');;

    var FoundCost = 0;

    for (var x = 0; x < VerticalTrackCost.length; x++) {
        if (VerticalTrackCost[x].field_519 == Blind_Blade_Width) {
            console.log(parseFloat(VerticalTrackCost[x].field_517), parseFloat(Frame_Width));
            if (x == 0 || parseFloat(VerticalTrackCost[x].field_517) >= parseFloat(Frame_Width)) {
                FoundCost = VerticalTrackCost[x].field_520;
            }
        }
    }

    var data = {};

    if (FoundCost > 0 && cellValue != FoundCost) {


        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views["view_180"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_257"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_289"].model.fetch();
            }
            catch (err) { }

        }

    });
}

function GetVerticalBlade(record, cellValue, recordID, viewId, cat) {
    var Frame_Length = record.field_150.replace(/,/g, '');;

    var FoundCost = 0;
    for (var x = 0; x < VerticalBladeCost.length; x++) {
        if (VerticalBladeCost[x].field_525 == cat) {
            if (x == 0 || parseFloat(VerticalBladeCost[x].field_523) >= parseFloat(Frame_Length)) {
                FoundCost = VerticalBladeCost[x].field_524
            }
        }
    }

    var data = {};

    if (FoundCost > 0 && cellValue != FoundCost) {


        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            Values = response.records;
            try {
                Knack.views["view_180"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_257"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_289"].model.fetch();
            }
            catch (err) { }

        }

    });
}
function UpdateAll(record, viewId) {

    // Do something after the inline edit



    var CalculatedValue = 0;
    var cellValue = record.field_272;
    var rcdwidth = record.field_123;
    var rcdlength = record.field_124;
    var rcdCat = record.field_266;
    var rxcBladeWidth = record.field_345;
    var recordID = record.id;
    var widthDed = record.field_954;
    var lengthDed = record.field_953;

    if (widthDed == "")
        widthDed = "0";

    if (lengthDed == "")
        lengthDed = "0";


    rcdwidth = (parseInt(rcdwidth.toString().replace(',', '')) - parseInt(widthDed.toString().replace(',', ''))).toString();
    rcdlength = (parseInt(rcdlength.toString().replace(',', '')) - parseInt(lengthDed.toString().replace(',', ''))).toString();
    console.log(rcdwidth, rcdlength);

    if (record.field_145 == "DBL ROLL LNK 2" || record.field_145 == "DBL ROLL LNK 3" || record.field_145 == "DBL ROLL LNK 4" || record.field_145 == "Double Rollers" || record.field_145 == "Linked Rollers 2" || record.field_145 == "Linked Rollers 3" || record.field_145 == "Linked Rollers 4") {

        UpdateByCat(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId);
    }
    else if (record.field_145 == "Rollers") {


        UpdateByCat(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId);
    }
    else if (record.field_145 == "Roman Blinds") {
        rcdCat = record.field_344;
        UpdateByCat_Roman(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId);
    }
    else if (record.field_145 == "Verticals") {
        rcdCat = record.field_343;
        UpdateByCat_Verticals(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }
    else if (record.field_145 == "Veri Shades") {
        rcdCat = record.field_343;
        UpdateByCat_VeriShades(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }
    else if (record.field_145 == "Vertical Track") {

        GetVerticalTrack(record, cellValue, recordID, viewId)
    }
    else if (record.field_145 == "Vertical Blades") {
        rcdCat = record.field_526;
        GetVerticalBlade(record, cellValue, recordID, viewId, rcdCat)
    }

    else if (record.field_145 == "Aluminium venetians") {
        rcdCat = '0';
        rxcBladeWidth = record.field_962;
        UpdateByCat_Aluminium(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }


    else if (record.field_145 == "Fauxwood venetians") {
        rcdCat = 0;
        if (record.field_370 == "Printed")
            rcdCat = 1;
        else if (record.field_370 == "Smooth & Texture")
            rcdCat = 2;
        rxcBladeWidth = record.field_962;
        UpdateByCat_Faux(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }
    else if (record.field_145 == "Panel glides") {
        var NPanel = record.field_527;
        var NChanel = record.field_538;

        UpdateByCat_PGlideTrack(rcdwidth, NPanel, NChanel, cellValue, recordID, viewId, rxcBladeWidth);

        rcdwidth = record.field_535;
        UpdateByCat_PGlide(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);



    }


}

$(document).on('knack-cell-update.view_783 , knack-cell-update.view_784 , knack-cell-update.view_778 , knack-cell-update.view_802 , knack-cell-update.view_799 , knack-cell-update.view_699 , knack-cell-update.view_698 , knack-cell-update.view_303 , knack-cell-update.view_257 , knack-cell-update.view_227 , knack-cell-update.view_289  , knack-record-create.view_233', function (event, view, record) {
    // Do something after the inline edit

    var viewId = view.key;

    var CalculatedValue = 0;
    var cellValue = record.field_272;
    var rcdwidth = record.field_123;
    var rcdlength = record.field_124;
    var rcdCat = record.field_266;
    var rxcBladeWidth = record.field_345;
    var recordID = record.id;
    var widthDed = record.field_954;
    var lengthDed = record.field_953;

    if (widthDed == "")
        widthDed = "0";

    if (lengthDed == "")
        lengthDed = "0";


    rcdwidth = (parseInt(rcdwidth.toString().replace(',', '')) - parseInt(widthDed.toString().replace(',', ''))).toString();
    rcdlength = (parseInt(rcdlength.toString().replace(',', '')) - parseInt(lengthDed.toString().replace(',', ''))).toString();
    console.log(rcdwidth, rcdlength);

    if (record.field_145 == "DBL ROLL LNK 2" || record.field_145 == "DBL ROLL LNK 3" || record.field_145 == "DBL ROLL LNK 4" || record.field_145 == "Double Rollers" || record.field_145 == "Linked Rollers 2" || record.field_145 == "Linked Rollers 3" || record.field_145 == "Linked Rollers 4") {

        UpdateByCat(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId);
    }
    else if (record.field_145 == "Rollers") {


        UpdateByCat(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId);
    }
    else if (record.field_145 == "Roman Blinds") {
        rcdCat = record.field_344;
        UpdateByCat_Roman(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId);
    }
    else if (record.field_145 == "Verticals") {
        rcdCat = record.field_343;
        UpdateByCat_Verticals(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }
    else if (record.field_145 == "Veri Shades") {
        rcdCat = record.field_343;
        UpdateByCat_VeriShades(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }
    else if (record.field_145 == "Vertical Track") {

        GetVerticalTrack(record, cellValue, recordID, viewId)
    }
    else if (record.field_145 == "Vertical Blades") {
        rcdCat = record.field_526;
        GetVerticalBlade(record, cellValue, recordID, viewId, rcdCat)
    }

    else if (record.field_145 == "Aluminium venetians") {
        rcdCat = '0';
        rxcBladeWidth = record.field_962;
        UpdateByCat_Aluminium(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }


    else if (record.field_145 == "Fauxwood venetians") {
        rcdCat = 0;
        if (record.field_370 == "Printed")
            rcdCat = 1;
        else if (record.field_370 == "Smooth & Texture")
            rcdCat = 2;
        rxcBladeWidth = record.field_962;
        UpdateByCat_Faux(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);
    }
    else if (record.field_145 == "Panel glides") {
        var NPanel = record.field_527;
        var NChanel = record.field_538;

        UpdateByCat_PGlideTrack(rcdwidth, NPanel, NChanel, cellValue, recordID, viewId, rxcBladeWidth);

        rcdwidth = record.field_535;
        UpdateByCat_PGlide(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth);



    }

});


function UpdateByCat_PGlide(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth) {
    var FoundCost = 0;

    var Values = Values_all_pGlide;


    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        if (Values[x].field_533 == rcdCat && parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_530)
            && parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_531) && FoundCost == 0) {
            FoundCost = Values[x].field_532;
        }
    }
    var data = {};
    data.field_341 = rcdCat;
    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views[viewId].model.fetch();
            }
            catch (err) { }
        }

    });

}

function UpdateByCat_PGlideTrack(rcdwidth, NPanel, NChanel, cellValue, recordID, viewId, rxcBladeWidth) {
    var FoundCost = 0;

    var Values = Values_all_pGlideTrack;


    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        if (parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_542)
            && Values[x].field_543 == NPanel && Values[x].field_545 == NChanel && FoundCost == 0) {
            FoundCost = Values[x].field_544;
        }
    }

    var data = {};

    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_539 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            //console.log(response);
            Values = response.records;
            try {
                Knack.views[viewId].model.fetch();
            }
            catch (err) { }
        }

    });

}



function UpdateByCat(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId) {
    var FoundCost = 0;

    var Values = Values_all;


    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        //console.log(Values[x].field_269,rcdCat , rcdwidth , Values[x].field_270, rcdlength , Values[x].field_271 );
        if (Values[x].field_269 == rcdCat &&
            parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_270.replace(',', '')) &&
            parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_271.replace(',', '')) && FoundCost == 0) {

            console.log(Values[x].field_269, rcdCat,
                parseInt(rcdwidth.replace(',', '')), parseInt(Values[x].field_270.replace(',', '')),
                parseInt(rcdlength.replace(',', '')), parseInt(Values[x].field_271.replace(',', '')))

            FoundCost = Values[x].field_268;
        }
    }

    var data = {};
    data.field_341 = rcdCat;
    if (FoundCost > 0 && cellValue != FoundCost) {


        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views["view_227"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_180"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_257"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_289"].model.fetch();
            }
            catch (err) { }



        }

    });

}

function UpdateByCat_Roman(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId) {
    var FoundCost = 0;

    var Values = Values_all_Roman;


    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        if (Values[x].field_333 == rcdCat && parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_330)
            && parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_331) && FoundCost == 0) {
            FoundCost = Values[x].field_332;
        }
    }
    var data = {};
    data.field_341 = rcdCat;
    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views["view_227"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_257"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_289"].model.fetch();
            }
            catch (err) { }
        }

    });

}

function UpdateByCat_Verticals(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth) {
    var FoundCost = 0;

    var Values = Values_all_Verticals;


    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        if (Values[x].field_322 == rcdCat &&
            parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_319) &&
            parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_320) &&
            FoundCost == 0 && (rxcBladeWidth) == (Values[x].field_323)) {

            FoundCost = Values[x].field_321;
        }
    }
    var data = {};
    data.field_341 = rcdCat;
    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views["view_227"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_257"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_289"].model.fetch();
            }
            catch (err) { }

        }

    });

}


function UpdateByCat_VeriShades(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth) {
    var FoundCost = 0;

    var Values = Values_all_VeriShades;

    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        rcdCat = 1;
        if (Values[x].field_634 == rcdCat &&
            parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_631) &&
            parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_632) &&
            FoundCost == 0) {

            FoundCost = Values[x].field_633;
        }
    }
    console.log(FoundCost);
    var data = {};
    data.field_341 = rcdCat;
    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views["view_227"].model.fetch();

            }
            catch (err) { }
            try {
                Knack.views["view_257"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_289"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_799"].model.fetch();
            }
            catch (err) { }
            try {
                Knack.views["view_802"].model.fetch();
            }
            catch (err) { }

        }

    });

}

function UpdateByCat_Aluminium(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth) {
    var FoundCost = 0;

    var Values = Values_all_Aluminium;

    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        if (FoundCost == 0) {
            if ((rxcBladeWidth) == (Values[x].field_328)) {
                //console.log(rcdwidth , parseInt(Values[x].field_325))
                if (parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_325)) {
                    // console.log(parseInt(rcdlength.replace(',', '')) , parseInt(Values[x].field_326))

                    if (parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_326)) {

                        FoundCost = Values[x].field_327;
                    }
                }
            }
        }
    }

    var data = {};
    data.field_341 = '0';
    data.field_249 = '';
    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views[viewId].model.fetch();
            }
            catch (err) { }
        }

    });

}

function UpdateByCat_Faux(rcdCat, rcdwidth, rcdlength, cellValue, recordID, viewId, rxcBladeWidth) {
    var FoundCost = 0;

    var Values = Values_all_Faux;


    for (var x = 0; x < Values.length; x++) {
        //console.log(Values[x]);
        if (Values[x].field_346 == rcdCat && parseInt(rcdwidth.replace(',', '')) <= parseInt(Values[x].field_313)
            && parseInt(rcdlength.replace(',', '')) <= parseInt(Values[x].field_314) && FoundCost == 0 &&
            (rxcBladeWidth) == (Values[x].field_316)) {
            FoundCost = Values[x].field_315;
        }
    }
    var data = {};
    data.field_341 = rcdCat;
    if (FoundCost > 0 && cellValue != FoundCost) {

        data.field_272 = FoundCost;
    }
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + recordID,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            console.log(response);
            Values = response.records;
            try {
                Knack.views[viewId].model.fetch();
            }
            catch (err) { }
        }

    });

}


$(document).on('knack-cell-update.view_287_x , knack-cell-update.view_175_x', function (event, view, record) {
    var data = {};
    data.field_309 = "0";
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_35/records/' + record.id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            try {
                UpdateRandom_one(record.id);
                // Knack.views["view_287"].model.fetch();
            }
            catch (err) { }
        }
    });
});
//view_287


$(document).on('knack-view-render.view_232', function (event, view, data) {
    location.href = "#" + $("#view_232 a.kn-link").attr("href").split("#")[1];
});

$(document).on('knack-view-render.view_530', function (event, view, data) {
    location.href = "#" + $("#view_530 a.kn-link").attr("href").split("#")[1];
});

$(document).on('knack-view-render.view_538', function (event, view, data) {
    location.href = "#" + $("#view_538 a.kn-link").attr("href").split("#")[1];
});

$(document).on('knack-view-render.view_550', function (event, view, data) {
    location.href = "#" + $("#view_550 a.kn-link").attr("href").split("#")[1];
});

$(document).on('knack-view-render.view_560', function (event, view, data) {
    location.href = "#" + $("#view_560 a.kn-link").attr("href").split("#")[1];
});

$(document).on('knack-view-render.view_569', function (event, view, data) {
    location.href = "#" + $("#view_569 a.kn-link").attr("href").split("#")[1];
});



function ShowHideBlindFabric(col) {
    var Object = $("#view_233_field_249_chzn ul.chzn-results").find("li");
    var object_select = $("#view_233-field_249").find("option");;

    for (var x = 1; x < Object.length; x++) {
        $(Object[x]).hide();

        for (var y = 0; y < FindFabricNoNillValue.length; y++) {

            if (FindFabricNoNillValue[y].field_243 == $.trim($(Object[x]).html())
                && FindFabricNoNillValue[y][col] != "Nil") {
                $(Object[x]).show();
            }
        }
    }
}
//https://www.knack.com/developer-documentation/#jquery-amp-javascript
$("#view_233-field_145").live("change", function () {


    $("#kn-input-field_536").hide();
    $("#kn-input-field_983").hide();

    $("#kn-input-field_962").hide();
    $("#kn-input-field_310").hide();

    $("#kn-input-field_537").hide();

    $("#kn-input-field_645").hide();

    $("#kn-input-field_646").hide();

    $("#kn-input-field_527").hide();
    $("#kn-input-field_538").hide();


    $("#kn-input-field_501").hide();
    $("#kn-input-field_526").hide();
    $("#kn-input-field_149").show();
    $("#kn-input-field_954").show();
    $("#kn-input-field_125").show();
    $("#kn-input-field_133").show();
    $("#kn-input-field_134").show();
    $("#kn-input-field_138").show();
    $("#kn-input-field_139").show();
    $("#kn-input-field_253").show();
    $("#kn-input-field_335").show();


    $("#kn-input-field_258").show();
    $("#kn-input-field_261").show();
    $("#kn-input-field_349").show();
    $("#kn-input-field_350").show();
    $("#kn-input-field_351").show();
    $("#kn-input-field_352").show();
    $("#kn-input-field_353").show();

    $("#kn-input-field_137").show();
    $("#kn-input-field_150").show();
    $("#kn-input-field_953").show();
    $("#kn-input-field_138").show();
    $("#kn-input-field_139").show();
    $("#kn-input-field_249").show();
    $("#kn-input-field_360").show();
    $("#kn-input-field_352").show();

    var valSelected = $(this).val();
    var options = $("#view_233-field_345").find("option");
    var options_BCT = $("#view_233-field_253").find("option");
    var options_BBT = $("#view_233-field_353").find("option");
    var options_BTrack = $("#kn-input-field_349 .chzn-drop .chzn-results").find("li");

    $("#kn-input-field_486").hide();
    $("#kn-input-field_370").hide();
    for (var x = 1; x < options_BCT.length; x++) {
        $(options_BCT[x]).hide();
    }
    for (var x = 1; x < options_BTrack.length; x++) {
        $(options_BTrack[x]).show();
    }

    for (var x = 1; x < options_BBT.length; x++) {
        $(options_BBT[x]).hide();
    }
    if (valSelected == "Double Rollers" || valSelected == "DBL ROLL LNK 2" || valSelected == "DBL ROLL LNK 3" || valSelected == "DBL ROLL LNK 4") {
        $("#view_233-field_486").val('Front Roller');
        $("#view_233 .kn-button").html('Next');
        $("#view_233-field_486").attr("disabled", true);
        if (valSelected != "Double Rollers") {
            $("#kn-input-field_501").show();
            $("#view_233-field_501").val(1);
        }

        $("#kn-input-field_486").show();

    }
    else if (valSelected == "Linked Rollers 2" || valSelected == "Linked Rollers 3" || valSelected == "Linked Rollers 4") {
        $("#kn-input-field_501").show();
        $("#view_233-field_501").val(1);
        $("#view_233-field_501").attr("disabled", true);
        $("#view_233-field_486").attr("disabled", true);
        $("#view_233 .kn-button").html('Next');
    }
    else {

        $("#view_233 .kn-button").html('Submit');
        $("#view_233-field_486").attr("disabled", false);
    }

    if (valSelected == "Panel glides") {


        //Hide all 

        $("#kn-input-field_526").hide();
        $("#kn-input-field_501").hide();
        $("#kn-input-field_526").hide();
        $("#kn-input-field_149").hide();
        $("#kn-input-field_954").hide();
        $("#kn-input-field_125").hide();
        $("#kn-input-field_133").hide();
        $("#kn-input-field_134").hide();
        $("#kn-input-field_138").hide();
        $("#kn-input-field_139").hide();
        $("#kn-input-field_253").hide();
        $("#kn-input-field_335").hide();
        $("#kn-input-field_345").hide();

        $("#kn-input-field_258").hide();
        $("#kn-input-field_261").hide();
        $("#kn-input-field_349").hide();
        $("#kn-input-field_350").hide();
        $("#kn-input-field_351").hide();
        $("#kn-input-field_352").hide();
        $("#kn-input-field_353").hide();

        $("#kn-input-field_137").hide();
        $("#kn-input-field_150").hide();
        $("#kn-input-field_953").hide();
        $("#kn-input-field_138").hide();
        $("#kn-input-field_139").hide();
        $("#kn-input-field_249").hide();

        $("#kn-input-field_352").hide();
        $("#kn-input-field_254").hide();
        $("#kn-input-field_255").hide();


        $("#kn-input-field_256").hide();
        $("#kn-input-field_257").hide();
        $("#kn-input-field_259").hide();
        $("#kn-input-field_260").hide();
        $("#kn-input-field_354").hide();
        $("#kn-input-field_494").hide();
        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();
        $("#kn-input-field_356").hide();
        $("#kn-input-field_356").hide();

        // end hide 


        $("#kn-input-field_122").show();
        $("#kn-input-field_249").show();
        $("#kn-input-field_145").show();
        $("#kn-input-field_360").show();
        $("#kn-input-field_253").show();
        $("#kn-input-field_310").show();
        $("#kn-input-field_266").show();
        $("#kn-input-field_125").show();
        $("#kn-input-field_149").show();
        $("#kn-input-field_954").show();
        $("#kn-input-field_134").show();
        $("#kn-input-field_133").show();
        $("#kn-input-field_151").show();
        $("#kn-input-field_535").show();
        $("#kn-input-field_536").show();
        $("#kn-input-field_137").show();
        $("#kn-input-field_150").show();
        $("#kn-input-field_953").show();
        $("#kn-input-field_138").show();
        $("#kn-input-field_139").show();
        $("#kn-input-field_124").show();
        $("#kn-input-field_527").show();
        $("#kn-input-field_272").show();
        $("#kn-input-field_534").show();

        $("#kn-input-field_537").show();
        $("#kn-input-field_527").show();
        $("#kn-input-field_538").show();
        $("#kn-input-field_125").show();
        $("#kn-input-field_149").show();
        $("#kn-input-field_954").show();
        $("#kn-input-field_134").show();
        $("#kn-input-field_133").show();
        $("#kn-input-field_123").show();
        $("#kn-input-field_140").show();
        $("#kn-input-field_539").show();




    }
    else if (valSelected == "DBL ROLL LNK 2" || valSelected == "DBL ROLL LNK 3" || valSelected == "DBL ROLL LNK 4" || valSelected == "Rollers" || valSelected == "Roman Blinds" || valSelected == "Double Rollers" || valSelected == "Linked Rollers 2" || valSelected == "Linked Rollers 3" || valSelected == "Linked Rollers 4") {
        if (valSelected == "Roman Blinds")
            ShowHideBlindFabric('field_264');
        else
            ShowHideBlindFabric('field_343');

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Opti M3" || $(options_BCT[x]).val() == "Opti M1-S" || $(options_BCT[x]).val() == "Opti X-Series" || $(options_BCT[x]).val() == "Opti Somfy" || $(options_BCT[x]).val() == "Opti Becker")
                $(options_BCT[x]).show();
        }


        $("#kn-input-field_345").hide();
        $("#kn-input-field_349").hide();
        $("#kn-input-field_354").show();
        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_359").show();
        $("#kn-input-field_360").show();
        $("#kn-input-field_361").show();


        $("#kn-input-field_339").hide();
        $("#kn-input-field_350").hide();
        $("#kn-input-field_357").hide();
        $("#kn-input-field_351").hide();
        $("#kn-input-field_352").hide();
        $("#kn-input-field_353").hide();
        $("#kn-input-field_354").hide();

        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();



        //$("#kn-input-field_255").hide();
        //$("#kn-input-field_256").hide();
        //$("#kn-input-field_257").hide();
        //$("#kn-input-field_259").hide();
        //$("#kn-input-field_260").hide();
        //$("#kn-input-field_261").hide();


        $("#kn-input-field_249").show();
        $("#kn-input-field_254").show();
        $("#kn-input-field_255").show();
        $("#kn-input-field_256").show();
        $("#kn-input-field_257").show();
        $("#kn-input-field_259").show();
        $("#kn-input-field_260").show();
        $("#kn-input-field_261").show();
        $("#kn-input-field_494").hide();
    }

    else if (valSelected == "Veri Shades" || valSelected == "Verticals" || valSelected == "Vertical Track" || valSelected == "Vertical Blades") {

        if (valSelected == "Verticals") {
            $("#kn-input-field_983").show();
        }
        if (valSelected == "Verticals" || valSelected == "Vertical Track" || valSelected == "Vertical Blades") {
            for (var x = 1; x < options_BTrack.length; x++) {
                $(options_BTrack[x]).hide();
                if ($(options_BTrack[x]).text() == "40mm with Insert" || $(options_BTrack[x]).text() == "Low Profile") {
                    $(options_BTrack[x]).show();
                }
            }
        }
        else {
            for (var x = 1; x < options_BTrack.length; x++) {
                $(options_BTrack[x]).hide();
                if ($(options_BTrack[x]).text() != "40mm with Insert" && $(options_BTrack[x]).text() != "Low Profile") {
                    $(options_BTrack[x]).show();
                }
            }
        }

        ShowHideBlindFabric('field_262');
        for (var x = 1; x < options_BBT.length; x++) {
            if ($(options_BBT[x]).val() == "Face Fit 95mm Bkt" || $(options_BBT[x]).val() == "Face Fit Ext Bkt"
                || $(options_BBT[x]).val() == "Top Fix Bkt" || $(options_BBT[x]).val() == "Top Fix Ext")
                $(options_BBT[x]).show();
        }
        if (valSelected == "Verticals" || valSelected == "Vertical Track" || valSelected == "Vertical Blades") {
            $("#view_233-field_345").val(0);
            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "180mm" || $(options[x]).val() == "127mm" || $(options[x]).val() == "100mm" || $(options[x]).val() == "89mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }
        }
        if (valSelected == "Veri Shades") {

            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "180mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }
            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Wand")
                    $(options_BCT[x]).show();
            }
        }
        else {
            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Wand" || $(options_BCT[x]).val() == "Chain")
                    $(options_BCT[x]).show();
            }
        }





        if (valSelected != "Veri Shades")
            $("#kn-input-field_345").show();

        if (valSelected == "Veri Shades") {
            $("#kn-input-field_962").hide();
            $("#kn-input-field_345").hide();
        }
        $("#kn-input-field_349").show();
        $("#kn-input-field_339").show();
        $("#kn-input-field_350").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_351").show();
        $("#kn-input-field_352").show();
        $("#kn-input-field_353").show();



        $("#kn-input-field_249").show();
        $("#kn-input-field_349").show();
        $("#kn-input-field_350").show();
        $("#kn-input-field_251").show();
        $("#kn-input-field_252").show();
        $("#kn-input-field_253").show();
        $("#kn-input-field_257").show();

        $("#kn-input-field_354").hide();
        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();

        $("#kn-input-field_359").hide();
        $("#kn-input-field_360").show();
        $("#kn-input-field_361").hide();



        $("#kn-input-field_254").hide();
        $("#kn-input-field_255").hide();
        $("#kn-input-field_256").hide();
        $("#kn-input-field_257").hide();
        $("#kn-input-field_259").hide();
        $("#kn-input-field_260").hide();
        $("#kn-input-field_261").show();
        $("#kn-input-field_354").hide();

        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();
        $("#kn-input-field_494").hide();

        if (valSelected == "Veri Shades") {
            $("#kn-input-field_645").show();

            $("#kn-input-field_646").show();
            $("#kn-input-field_249").hide();

            $("#kn-input-field_360").hide();
            $("#kn-input-field_261").hide();
            $("#kn-input-field_352").hide();
            $("#kn-input-field_353").hide();
        }


        if (valSelected == "Vertical Track") {
            $("#kn-input-field_137").hide();
            $("#kn-input-field_150").hide();
            $("#kn-input-field_953").hide();
            $("#kn-input-field_138").hide();
            $("#kn-input-field_139").hide();
            $("#kn-input-field_249").hide();
            $("#kn-input-field_360").hide();
            $("#kn-input-field_352").hide();
        }

        if (valSelected == "Vertical Blades") {
            $("#kn-input-field_149").hide();
            $("#kn-input-field_954").hide();
            $("#kn-input-field_125").hide();
            $("#kn-input-field_133").hide();
            $("#kn-input-field_134").hide();
            $("#kn-input-field_138").hide();
            $("#kn-input-field_139").hide();
            $("#kn-input-field_253").hide();
            $("#kn-input-field_335").hide();


            $("#kn-input-field_258").hide();
            $("#kn-input-field_261").hide();
            $("#kn-input-field_349").hide();
            $("#kn-input-field_350").hide();
            $("#kn-input-field_351").hide();
            $("#kn-input-field_352").hide();
            $("#kn-input-field_353").hide();
            $("#kn-input-field_526").show();
        }

    }
    else if (valSelected == "Aluminium venetians" || valSelected == "Fauxwood venetians") {
        $("#kn-input-field_962").show();
        //if (valSelected == "Aluminium venetians")
        //    ShowHideBlindFabric('field_264');
        if (valSelected == "Fauxwood venetians") {
            ShowHideBlindFabric('field_347');
        }
        $("#view_233-field_345").val(0);
        if (valSelected == "Aluminium venetians") {
            for (var x = 1; x < options_BBT.length; x++) {
                if ($(options_BBT[x]).val() == "Swing Top Fix" || $(options_BBT[x]).val() == "Swing Face Fit")
                    $(options_BBT[x]).show();
            }
            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "16mm"
                    || $(options[x]).val() == "25mm"
                    || $(options[x]).val() == "25mm S"
                    || $(options[x]).val() == "25mm P"
                    || $(options[x]).val() == "50mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Standard Wand Tilter" || $(options_BCT[x]).val() == "Magic Wand")
                    $(options_BCT[x]).show();
            }
        }
        else if (valSelected == "Fauxwood venetians") {

            for (var x = 1; x < options_BBT.length; x++) {
                if ($(options_BBT[x]).val() == "Std Top Fix" || $(options_BBT[x]).val() == "Spring Top Fix"
                    || $(options_BBT[x]).val() == "Std Face Fix" || $(options_BBT[x]).val() == "Spring Face Fix")
                    $(options_BBT[x]).show();
            }

            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "50mm" || $(options[x]).val() == "63mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Cord" || $(options_BCT[x]).val() == "Wand")
                    $(options_BCT[x]).show();
            }
            $("#kn-input-field_370").show();
        }
        if (valSelected != "Veri Shades")
            $("#kn-input-field_345").show();


        if (valSelected == "Veri Shades") {
            $("#kn-input-field_962").hide();
            $("#kn-input-field_345").hide();
        }

        $("#kn-input-field_349").hide();
        if (valSelected == "Fauxwood venetians") {
            $("#kn-input-field_354").show();
            $("#kn-input-field_494").hide();
        }

        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();
        $("#kn-input-field_357").hide();
        $("#kn-input-field_359").hide();
        $("#kn-input-field_360").hide();
        $("#kn-input-field_361").hide();

        $("#kn-input-field_339").hide();
        $("#kn-input-field_350").hide();
        $("#kn-input-field_357").hide();
        $("#kn-input-field_351").hide();
        $("#kn-input-field_352").hide();
        $("#kn-input-field_353").show();

        if (valSelected == "Aluminium venetians") {
            $("#kn-input-field_354").hide();
            $("#kn-input-field_494").show();
        }

        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();



        $("#kn-input-field_249").hide();
        $("#kn-input-field_254").hide();
        $("#kn-input-field_255").hide();

        $("#kn-input-field_256").hide();
        $("#kn-input-field_257").hide();
        $("#kn-input-field_259").hide();
        $("#kn-input-field_260").hide();
        $("#kn-input-field_261").hide();


    }
    else {
        $("#kn-input-field_494").hide();
        if (valSelected != "Veri Shades")
            $("#kn-input-field_345").show();

        if (valSelected == "Veri Shades") {
            $("#kn-input-field_962").hide();
            $("#kn-input-field_345").hide();
        }

        $("#kn-input-field_349").show();
        $("#kn-input-field_354").show();
        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_359").show();
        $("#kn-input-field_360").show();
        $("#kn-input-field_361").show();

        $("#kn-input-field_339").show();
        $("#kn-input-field_350").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_351").show();
        $("#kn-input-field_352").show();
        $("#kn-input-field_353").show();
        $("#kn-input-field_354").show();

        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();





        $("#kn-input-field_249").show();
        $("#kn-input-field_254").show();
        $("#kn-input-field_255").show();

        $("#kn-input-field_256").show();
        $("#kn-input-field_257").show();
        $("#kn-input-field_259").show();
        $("#kn-input-field_260").show();
        $("#kn-input-field_261").show();




    }
});

var isNext = 0;
var BlindRecord = {};
$(document).on('knack-record-create.view_233', function (event, view, record) {
    /*
    try {
        Knack.views["view_180"].model.fetch();
    }
    catch (err) {

    }
    try { Knack.views["view_259"].model.fetch(); }
    catch (err) {

    }
    */
    var BlindType = record.field_145;
    var RollerPosition = record.field_486;
    var BlindPos = record.field_501;

    if ((BlindType == "Double Rollers" && RollerPosition == "Front Roller")
        || (BlindType == "DBL ROLL LNK 2" && (RollerPosition == "Front Roller" || BlindPos == 1 || BlindPos == 2 || BlindPos == 3))
        || (BlindType == "DBL ROLL LNK 3" && (RollerPosition == "Front Roller" || BlindPos == 1 || BlindPos == 2 || BlindPos == 3 || BlindPos == 4 || BlindPos == 5))
        || (BlindType == "DBL ROLL LNK 4" && (RollerPosition == "Front Roller" || BlindPos == 1 || BlindPos == 2 || BlindPos == 3 || BlindPos == 4 || BlindPos == 5 || BlindPos == 6 || BlindPos == 7))) {

        $("#view_231 .kn-link-1").trigger("click");
        isNext = 1;
        BlindRecord = record;

        var Idfield = location.href.split('/')[location.href.split('/').length - 2];
        //console.log('#quotes/quote-details/' + Idfield + '/add-room-curtain/' + Idfield + '/');
        location.href = '#quotes/quote-details/' + Idfield + '/add-blind-room/' + Idfield + '/add-blind-room-quote/' + Idfield + '/';

        //https://focusyourthinking.knack.com/cairns-curtains-and-blinds#quotes/quote-details/5b84f02c263da537da28b7b6/add-blind-room/5b84f02c263da537da28b7b6/add-blind-room-quote/5b84f02c263da537da28b7b6/
    }
    else if (BlindType == "Linked Rollers 2" && BlindPos == 1
        || BlindType == "Linked Rollers 3" && (BlindPos == 1 || BlindPos == 2)
        || BlindType == "Linked Rollers 4" && (BlindPos == 1 || BlindPos == 2 || BlindPos == 3)) {

        $("#view_231 .kn-link-1").trigger("click");
        isNext = 1;
        BlindRecord = record;
        var Idfield = location.href.split('/')[location.href.split('/').length - 2];
        //console.log('#quotes/quote-details/' + Idfield + '/add-room-curtain/' + Idfield + '/');
        location.href = '#quotes/quote-details/' + Idfield + '/add-blind-room/' + Idfield + '/add-blind-room-quote/' + Idfield + '/';

    }
    else {
        setTimeout(function () {
            $(".close-modal").trigger("click");
            isNext = 0;
        }, 1000);
    }

});


$(document).on('knack-record-create.view_7', function (event, view, record) {
    location.href = '#quotes/add-new-quote/';
});



/*
$(document).on('knack-record-create.view_233', function (event, view, record) {
    var QuoteId = location.href.split('/')[location.href.split('/').length - 2];
    var data = {};
    data.field_220 = [];
    data.field_220.push(QuoteId);

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + record.id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            try {
                Knack.views["view_227"].model.fetch();
                Knack.views["view_257"].model.fetch();
                Knack.views["view_289"].model.fetch();
            }
            catch (err)
            { }
        }

    });

});
*/

$(document).on('knack-view-render.view_300', function (event, view, data) {
    HideShow_view_300();
});


$(document).on('knack-view-render.view_258', function (event, view, data) {
    HideShow_view_258();
});
$("#view_300-field_145").live("change", function () {
    HideShow_view_300();
});



function HideShow_view_258() {
    var valSelected = $.trim($(".field_145 .kn-detail-body").text());
    $("#kn-input-field_149").show();
    $("#kn-input-field_954").show();
    $("#kn-input-field_125").show();
    $("#kn-input-field_133").show();
    $("#kn-input-field_134").show();
    $("#kn-input-field_138").show();
    $("#kn-input-field_139").show();
    $("#kn-input-field_253").show();
    $("#kn-input-field_335").show();


    $("#kn-input-field_258").show();
    $("#kn-input-field_261").show();
    $("#kn-input-field_349").show();
    $("#kn-input-field_350").show();
    $("#kn-input-field_351").show();
    $("#kn-input-field_352").show();
    $("#kn-input-field_353").show();

    $("#kn-input-field_137").show();
    $("#kn-input-field_150").show();
    $("#kn-input-field_953").show();
    $("#kn-input-field_138").show();
    $("#kn-input-field_139").show();
    $("#kn-input-field_249").show();
    $("#kn-input-field_360").show();
    $("#kn-input-field_352").show();

    $(".field_370").hide();

    if (valSelected == "DBL ROLL LNK 2" || valSelected == "DBL ROLL LNK 3" || valSelected == "DBL ROLL LNK 4" || valSelected == "Rollers" || valSelected == "Roman Blinds" || valSelected == "Double Rollers" || valSelected == "Linked Rollers 2" || valSelected == "Linked Rollers 3" || valSelected == "Linked Rollers 4") {



        $(".field_345").hide();
        $(".field_349").hide();
        $(".field_354").show();
        $(".field_355").show();
        $(".field_356").show();
        $(".field_357").show();
        $(".field_359").show();
        $(".field_360").show();
        $(".field_361").show();


        $(".field_339").hide();
        $(".field_350").hide();
        $(".field_357").hide();
        $(".field_351").hide();
        $(".field_352").hide();
        $(".field_353").hide();
        $(".field_354").hide();

        $(".field_355").hide();
        $(".field_356").hide();



        //$(".field_255").hide();
        //$(".field_256").hide();
        //$(".field_257").hide();
        //$(".field_259").hide();
        //$(".field_260").hide();
        //$(".field_261").hide();


        $(".field_249").show();
        $(".field_254").show();
        $(".field_255").show();
        $(".field_256").show();
        $(".field_257").show();
        $(".field_259").show();
        $(".field_260").show();
        $(".field_261").show();

    }

    else if (valSelected == "Verticals" || valSelected == "Vertical Track" || valSelected == "Vertical Blades") {

        if (valSelected != "Veri Shades")
            $(".field_345").show();

        if (valSelected == "Veri Shades") {
            $(".field_962").hide();
            $(".field_345").hide();
        }

        $(".field_349").show();
        $(".field_339").show();
        $(".field_350").show();
        $(".field_357").show();
        $(".field_351").show();
        $(".field_352").show();
        $(".field_353").show();



        $(".field_249").show();
        $(".field_349").show();
        $(".field_350").show();
        $(".field_251").show();
        $(".field_252").show();
        $(".field_253").show();
        $(".field_257").show();

        $(".field_354").hide();
        $(".field_355").hide();
        $(".field_356").hide();

        $(".field_359").hide();
        $(".field_360").hide();
        $(".field_361").hide();



        $(".field_254").hide();
        $(".field_255").hide();
        $(".field_256").hide();
        $(".field_257").hide();
        $(".field_259").hide();
        $(".field_260").hide();
        $(".field_261").hide();
        $(".field_354").hide();

        $(".field_355").hide();
        $(".field_356").hide();
        if (valSelected == "Vertical Track") {
            $("#kn-input-field_137").hide();
            $("#kn-input-field_150").hide();
            $("#kn-input-field_953").hide();
            $("#kn-input-field_138").hide();
            $("#kn-input-field_139").hide();
            $("#kn-input-field_249").hide();
            $("#kn-input-field_360").hide();
            $("#kn-input-field_352").hide();
        }

        if (valSelected == "Vertical Blades") {
            $("#kn-input-field_149").hide();
            $("#kn-input-field_954").hide();
            $("#kn-input-field_125").hide();
            $("#kn-input-field_133").hide();
            $("#kn-input-field_134").hide();
            $("#kn-input-field_138").hide();
            $("#kn-input-field_139").hide();
            $("#kn-input-field_253").hide();
            $("#kn-input-field_335").hide();


            $("#kn-input-field_258").hide();
            $("#kn-input-field_261").hide();
            $("#kn-input-field_349").hide();
            $("#kn-input-field_350").hide();
            $("#kn-input-field_351").hide();
            $("#kn-input-field_352").hide();
            $("#kn-input-field_353").hide();

        }
    }
    else if (valSelected == "Aluminium venetians" || valSelected == "Fauxwood venetians") {
        if (valSelected == "Fauxwood venetians")
            $(".field_370").hide();
        $(".field_345").show();
        $(".field_349").hide();
        $(".field_354").hide();
        $(".field_355").hide();
        $(".field_356").hide();
        $(".field_357").hide();
        $(".field_359").hide();
        $(".field_360").hide();
        $(".field_361").hide();

        $(".field_339").hide();
        $(".field_350").hide();
        $(".field_357").hide();
        $(".field_351").hide();
        $(".field_352").hide();
        $(".field_353").show();
        $(".field_354").show();

        $(".field_355").show();
        $(".field_356").show();



        $(".field_249").hide();
        $(".field_254").hide();
        $(".field_255").hide();

        $(".field_256").hide();
        $(".field_257").hide();
        $(".field_259").hide();
        $(".field_260").hide();
        $(".field_261").hide();


    }
    else {
        if (valSelected != "Veri Shades")
            $(".field_345").show();


        if (valSelected == "Veri Shades") {
            $(".field_962").hide();
            $(".field_345").hide();
        }

        $(".field_349").show();
        $(".field_354").show();
        $(".field_355").show();
        $(".field_356").show();
        $(".field_357").show();
        $(".field_359").show();
        $(".field_360").show();
        $(".field_361").show();

        $(".field_339").show();
        $(".field_350").show();
        $(".field_357").show();
        $(".field_351").show();
        $(".field_352").show();
        $(".field_353").show();
        $(".field_354").show();

        $(".field_355").show();
        $(".field_356").show();





        $(".field_249").show();
        $(".field_254").show();
        $(".field_255").show();

        $(".field_256").show();
        $(".field_257").show();
        $(".field_259").show();
        $(".field_260").show();
        $(".field_261").show();




    }

}

///-------------------------------------for view_300-----------------------///
function HideShow_view_300() {
    var valSelected = $("#view_300-field_145").val();
    var options = $("#view_300-field_345").find("option");
    var options_BCT = $("#view_300-field_253").find("option");
    var options_BBT = $("#view_300-field_353").find("option");

    for (var x = 1; x < options_BCT.length; x++) {
        $(options_BCT[x]).hide();
    }

    for (var x = 1; x < options_BBT.length; x++) {
        $(options_BBT[x]).hide();
    }

    $("#kn-input-field_370").hide();
    if (valSelected == "DBL ROLL LNK 2" || valSelected == "DBL ROLL LNK 3" || valSelected == "DBL ROLL LNK 4" || valSelected == "Rollers" || valSelected == "Roman Blinds" || valSelected == "Double Rollers" || valSelected == "Linked Rollers 2" || valSelected == "Linked Rollers 3" || valSelected == "Linked Rollers 4") {

        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Opti M3" || $(options_BCT[x]).val() == "Opti M1-S" || $(options_BCT[x]).val() == "Opti X-Series" || $(options_BCT[x]).val() == "Opti Somfy" || $(options_BCT[x]).val() == "Opti Becker")
                $(options_BCT[x]).show();
        }

        $("#kn-input-field_345").hide();
        $("#kn-input-field_349").hide();
        $("#kn-input-field_354").show();
        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_359").show();
        $("#kn-input-field_360").show();
        $("#kn-input-field_361").show();


        $("#kn-input-field_339").hide();
        $("#kn-input-field_350").hide();
        $("#kn-input-field_357").hide();
        $("#kn-input-field_351").hide();
        $("#kn-input-field_352").hide();
        $("#kn-input-field_353").hide();
        $("#kn-input-field_354").hide();

        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();



        //$("#kn-input-field_255").hide();
        //$("#kn-input-field_256").hide();
        //$("#kn-input-field_257").hide();
        //$("#kn-input-field_259").hide();
        //$("#kn-input-field_260").hide();
        //$("#kn-input-field_261").hide();


        $("#kn-input-field_249").show();
        $("#kn-input-field_254").show();
        $("#kn-input-field_255").show();
        $("#kn-input-field_256").show();
        $("#kn-input-field_257").show();
        $("#kn-input-field_259").show();
        $("#kn-input-field_260").show();
        $("#kn-input-field_261").show();

    }

    else if (valSelected == "Verticals" || valSelected == "Vertical Track" || valSelected == "Vertical Blades") {
        for (var x = 1; x < options_BBT.length; x++) {
            if ($(options_BBT[x]).val() == "Face Fit 95mm Bkt" || $(options_BBT[x]).val() == "Face Fit Ext Bkt"
                || $(options_BBT[x]).val() == "Top Fix Bkt" || $(options_BBT[x]).val() == "Top Fix Ext")
                $(options_BBT[x]).show();
        }
        if (valSelected == "Verticals" || valSelected == "Vertical Track" || valSelected == "Vertical Blades") {
            $("#view_300-field_345").val(0);
            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "180mm" || $(options[x]).val() == "127mm" || $(options[x]).val() == "100mm" || $(options[x]).val() == "89mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }
        }
        for (var x = 1; x < options_BCT.length; x++) {
            if ($(options_BCT[x]).val() == "Wand" || $(options_BCT[x]).val() == "Chain")
                $(options_BCT[x]).show();
        }
        if (valSelected != "Veri Shades")
            $("#kn-input-field_345").show();

        if (valSelected == "Veri Shades") {
            $("#kn-input-field_962").hide();
            $("#kn-input-field_345").hide();
        }
        $("#kn-input-field_349").show();
        $("#kn-input-field_339").show();
        $("#kn-input-field_350").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_351").show();
        $("#kn-input-field_352").show();
        $("#kn-input-field_353").show();



        $("#kn-input-field_249").show();
        $("#kn-input-field_349").show();
        $("#kn-input-field_350").show();
        $("#kn-input-field_251").show();
        $("#kn-input-field_252").show();
        $("#kn-input-field_253").show();
        $("#kn-input-field_257").show();

        $("#kn-input-field_354").hide();
        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();

        $("#kn-input-field_359").hide();
        $("#kn-input-field_360").hide();
        $("#kn-input-field_361").hide();



        $("#kn-input-field_254").hide();
        $("#kn-input-field_255").hide();
        $("#kn-input-field_256").hide();
        $("#kn-input-field_257").hide();
        $("#kn-input-field_259").hide();
        $("#kn-input-field_260").hide();
        $("#kn-input-field_261").hide();
        $("#kn-input-field_354").hide();

        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();

    }
    else if (valSelected == "Aluminium venetians" || valSelected == "Fauxwood venetians") {

        $("#view_300-field_345").val(0);
        if (valSelected == "Aluminium venetians") {
            for (var x = 1; x < options_BBT.length; x++) {
                if ($(options_BBT[x]).val() == "Swing Top Fix" || $(options_BBT[x]).val() == "Swing Face Fit")
                    $(options_BBT[x]).show();
            }
            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "16mm"
                    || $(options[x]).val() == "25mm"
                    || $(options[x]).val() == "25mm S"
                    || $(options[x]).val() == "25mm P"
                    || $(options[x]).val() == "50mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Standard Wand Tilter" || $(options_BCT[x]).val() == "Magic Wand")
                    $(options_BCT[x]).show();
            }
        }
        else if (valSelected == "Fauxwood venetians") {
            for (var x = 1; x < options_BBT.length; x++) {
                if ($(options_BBT[x]).val() == "Std Top Fix" || $(options_BBT[x]).val() == "Spring Top Fix"
                    || $(options_BBT[x]).val() == "Std Face Fix" || $(options_BBT[x]).val() == "Spring Face Fix")
                    $(options_BBT[x]).show();
            }

            for (var x = 1; x < options.length; x++) {
                if ($(options[x]).val() == "50mm" || $(options[x]).val() == "63mm")
                    $(options[x]).show();
                else
                    $(options[x]).hide();
            }

            for (var x = 1; x < options_BCT.length; x++) {
                if ($(options_BCT[x]).val() == "Cord" || $(options_BCT[x]).val() == "Wand")
                    $(options_BCT[x]).show();
            }
            $("#kn-input-field_370").show();
        }
        if (valSelected != "Veri Shades")
            $("#kn-input-field_345").show();

        if (valSelected == "Veri Shades") {
            $("#kn-input-field_962").hide();
            $("#kn-input-field_345").hide();
        }

        $("#kn-input-field_349").hide();
        $("#kn-input-field_354").hide();
        $("#kn-input-field_355").hide();
        $("#kn-input-field_356").hide();
        $("#kn-input-field_357").hide();
        $("#kn-input-field_359").hide();
        $("#kn-input-field_360").hide();
        $("#kn-input-field_361").hide();

        $("#kn-input-field_339").hide();
        $("#kn-input-field_350").hide();
        $("#kn-input-field_357").hide();
        $("#kn-input-field_351").hide();
        $("#kn-input-field_352").hide();
        $("#kn-input-field_353").show();
        $("#kn-input-field_354").show();

        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();



        $("#kn-input-field_249").hide();
        $("#kn-input-field_254").hide();
        $("#kn-input-field_255").hide();

        $("#kn-input-field_256").hide();
        $("#kn-input-field_257").hide();
        $("#kn-input-field_259").hide();
        $("#kn-input-field_260").hide();
        $("#kn-input-field_261").hide();


    }
    else {
        if (valSelected != "Veri Shades")
            $("#kn-input-field_345").show();

        if (valSelected == "Veri Shades") {
            $("#kn-input-field_962").hide();
            $("#kn-input-field_345").hide();
        }

        $("#kn-input-field_349").show();
        $("#kn-input-field_354").show();
        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_359").show();
        $("#kn-input-field_360").show();
        $("#kn-input-field_361").show();

        $("#kn-input-field_339").show();
        $("#kn-input-field_350").show();
        $("#kn-input-field_357").show();
        $("#kn-input-field_351").show();
        $("#kn-input-field_352").show();
        $("#kn-input-field_353").show();
        $("#kn-input-field_354").show();

        $("#kn-input-field_355").show();
        $("#kn-input-field_356").show();





        $("#kn-input-field_249").show();
        $("#kn-input-field_254").show();
        $("#kn-input-field_255").show();

        $("#kn-input-field_256").show();
        $("#kn-input-field_257").show();
        $("#kn-input-field_259").show();
        $("#kn-input-field_260").show();
        $("#kn-input-field_261").show();


    }
}

$("#view_795  .kn-link-1 , #view_774  .kn-link-1 , #view_721 .kn-link-1 , #view_671 .kn-link-1 , #view_307 .kn-link-1 , #view_534 .kn-link-1 , #view_542 .kn-link-1 , #view_554 .kn-link-1 , #view_564 .kn-link-1 , #view_573 .kn-link-1 , #view_610 .kn-link-1").live("click", function () {
    setTimeout(function () {
        location.href = '#quotes-curtains/view-quote-details/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});

$("#view_795  .kn-link-2 , #view_774  .kn-link-2 , #view_721 .kn-link-2 , #view_671 .kn-link-2 , #view_307 .kn-link-2 , #view_534 .kn-link-2 , #view_542 .kn-link-2 , #view_554 .kn-link-2 , #view_564 .kn-link-2 , #view_573 .kn-link-2 , #view_610 .kn-link-2").live("click", function () {
    setTimeout(function () {
        location.href = '#quotes-blinds/view-quote-details2/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});

$("#view_795  .kn-link-3 , #view_774  .kn-link-3 , #view_721 .kn-link-3 , #view_671 .kn-link-3 , #view_307 .kn-link-3 , #view_534 .kn-link-3 , #view_542 .kn-link-3 , #view_554 .kn-link-3 , #view_564 .kn-link-3 , #view_573 .kn-link-3 , #view_610 .kn-link-3").live("click", function () {
    setTimeout(function () {
        location.href = '#panel-glides/view-quote-details7/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});

$("#view_795  .kn-link-4 , #view_774  .kn-link-4 , #view_721 .kn-link-4 , #view_671 .kn-link-4 , #view_307 .kn-link-4 , #view_534 .kn-link-4 , #view_542 .kn-link-4 , #view_554 .kn-link-4 , #view_564 .kn-link-4 , #view_573 .kn-link-4 , #view_610 .kn-link-4").live("click", function () {
    setTimeout(function () {
        location.href = '#veri-shades/view-quote-details8/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});


$("#view_795  .kn-link-5 , #view_774  .kn-link-5 , #view_721 .kn-link-5 , #view_671 .kn-link-5 , #view_307 .kn-link-5 , #view_534 .kn-link-5 , #view_542 .kn-link-5 , #view_554 .kn-link-5 , #view_564 .kn-link-5 , #view_573 .kn-link-5 , #view_610 .kn-link-5").live("click", function () {
    setTimeout(function () {
        location.href = '#quotes-shutters/view-quote-details3/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});


$("#view_795  .kn-link-6 , #view_774  .kn-link-6 , #view_721 .kn-link-6 , #view_671 .kn-link-6 ,  #view_307 .kn-link-6 , #view_534 .kn-link-6 , #view_542 .kn-link-6 , #view_554 .kn-link-6 , #view_564 .kn-link-6 , #view_573 .kn-link-6 , #view_610 .kn-link-6").live("click", function () {
    setTimeout(function () {
        location.href = '#quotes-worksheets/view-quote-details4/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});


$("#view_795  .kn-link-7 , #view_774  .kn-link-7 , #view_721 .kn-link-7 , #view_671 .kn-link-7 , #view_307 .kn-link-7 , #view_534 .kn-link-7 , #view_542 .kn-link-7 , #view_554 .kn-link-7 , #view_564 .kn-link-7 , #view_573 .kn-link-7 , #view_610 .kn-link-7").live("click", function () {
    setTimeout(function () {
        location.href = '#quotes-details/view-quote-details5/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});
$("#view_795  .kn-link-8 , #view_774  .kn-link-8 , #view_721 .kn-link-8 , #view_671 .kn-link-8 ,  #view_307 .kn-link-8 , #view_534 .kn-link-8 , #view_542 .kn-link-8 , #view_554 .kn-link-8 , #view_564 .kn-link-8 , #view_573 .kn-link-8 , #view_610 .kn-link-8").live("click", function () {
    setTimeout(function () {
        location.href = '#quotes-details/quote-details4/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});

$("#view_795  .kn-link-9 , #view_774  .kn-link-9 , #view_721 .kn-link-9 , #view_671 .kn-link-9 , #view_307 .kn-link-9 , #view_534 .kn-link-9 , #view_542 .kn-link-9 , #view_554 .kn-link-9 , #view_564 .kn-link-9 , #view_573 .kn-link-9 , #view_610 .kn-link-9").live("click", function () {
    setTimeout(function () {
        location.href = '#invoice-details/invoice-details2/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});
$("#view_795  .kn-link-10 , #view_774  .kn-link-10 , #view_721 .kn-link-10 , #view_671 .kn-link-10 , #view_307 .kn-link-10 , #view_534 .kn-link-10 , #view_542 .kn-link-10 , #view_554 .kn-link-10 , #view_564 .kn-link-10 , #view_573 .kn-link-10 , #view_610 .kn-link-10").live("click", function () {
    setTimeout(function () {
        location.href = '#deposits/view-quote-details6/' + location.href.split('/')[location.href.split('/').length - 2];
    }, 100);
});

//https://focusyourthinking.knack.com/cairns-curtains-and-blinds#deposits/room-quote-details2/5b289e6d6458a65817c11901/view-quote-details6/5b849f3aa7fe7211a5859d2a/
//// Install Worksheet Details
var CurrentCurtain = "";
$(document).on('knack-view-render.view_390', function (event, view, data) {

    var rows = $("#view_390 table").find("tbody tr");
    var obj = $("#view_390 table");
    var ListHtml = "<table >";
    for (var x = 0; x < rows.length; x++) {
        console.log($.trim($(rows[x]).find(".field_145").text()));

        ListHtml += "<tr>";
        // for Verticals
        if ($.trim($(rows[x]).find(".field_145").text()) == "Veri Shades" || $.trim($(rows[x]).find(".field_145").text()) == "Verticals" || $.trim($(rows[x]).find(".field_145").text()) == "Vertical Track"
            || $.trim($(rows[x]).find(".field_145").text()) == "Vertical Blades") {

            ListHtml += "<td style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380'  ><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td  style='width: 200px;'>" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;'   style='width:170px;'>" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += " <td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width:160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += " <td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_379").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Track:</b></td><td>" + $.trim($(rows[x]).find(".field_492").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += " <td  style='background: #D9D9D9;'><b>Fabric:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_389").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Control:</b></td><td>" + $.trim($(rows[x]).find(".field_253").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += " <td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Lth:</b></td><td>" + $.trim($(rows[x]).find(".field_261").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Stacking:</b></td><td>" + $.trim($(rows[x]).find(".field_351").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += " </td><td  style='background: #D9D9D9;'><b>Fascia:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_388").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
        }
        //for Rollers
        if ($.trim($(rows[x]).find(".field_145").text()) == "Rollers") {
            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380' ><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_391").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Colour:</b></td><td>" + $.trim($(rows[x]).find(".field_259").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fabric:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_389").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Clr:</b></td><td>" + $.trim($(rows[x]).find(".field_260").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Length:</b></td><td>" + $.trim($(rows[x]).find(".field_261").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_258").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fascia:</b></td><td>" + $.trim($(rows[x]).find(".field_388").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Ultra Spring:</b></td><td>" + (($.trim($(rows[x]).find(".field_1039").text()) == "") ? "No" : "Yes") + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
        }

        //for Linked Rollers
        if ($.trim($(rows[x]).find(".field_145").text()) == "Linked Rollers 2"
            || $.trim($(rows[x]).find(".field_145").text()) == "Linked Rollers 3"
            || $.trim($(rows[x]).find(".field_145").text()) == "Linked Rollers 4") {


            var Linked2 = "";
            var Linked3 = "";
            var Linked4 = "";


            var Linked2_D = "";
            var Linked3_D = "";
            var Linked4_D = "";
            var CompleteWidth = 0;

            var inc = 0;
            CompleteWidth = parseFloat($.trim($(rows[x]).find(".field_956").text()).replace(',', ''));

            if (x + 1 < rows.length) {
                if ($.trim($(rows[x + 1]).find(".field_501").text()) == "2") {
                    Linked2 = $.trim($(rows[x + 1]).find(".field_956").text());
                    Linked2_D = $.trim($(rows[x + 1]).find(".field_258").text());
                    CompleteWidth += parseFloat($.trim($(rows[x + 1]).find(".field_956").text()).replace(',', ''));
                    inc++;
                }
            }
            if (x + 2 < rows.length) {
                if ($.trim($(rows[x + 2]).find(".field_501").text()) == "3") {
                    Linked3 = $.trim($(rows[x + 2]).find(".field_123").text());
                    Linked3_D = $.trim($(rows[x + 2]).find(".field_258").text());
                    CompleteWidth += parseFloat($.trim($(rows[x + 2]).find(".field_956").text()).replace(',', ''));
                    inc++;
                }
            }
            if (x + 3 < rows.length) {
                if ($.trim($(rows[x + 3]).find(".field_501").text()) == "4") {
                    Linked4 = $.trim($(rows[x + 3]).find(".field_956").text());
                    Linked4_D = $.trim($(rows[x + 3]).find(".field_258").text());
                    CompleteWidth += parseFloat($.trim($(rows[x + 3]).find(".field_956").text()).replace(',', ''));
                    inc++;
                }
            }


            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380' ><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + CompleteWidth.toLocaleString('en') + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9; width:88px;'><b>L F/W 1:</b></td><td colspan=3 >" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>L F/W 2:</b></td><td >" + Linked2 + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>L F/W 3:</b></td><td >" + Linked3 + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>L F/W 4:</b></td><td>" + Linked4 + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9; width: 88px;'><b>Draw 1:</b></td><td colspan=3 >" + $.trim($(rows[x]).find(".field_258").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw 2:</b></td><td >" + Linked2_D + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw 3:</b></td><td >" + Linked3_D + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw 4:</b></td><td>" + Linked4_D + "</td></tr>";



            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_391").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Colour:</b></td><td>" + $.trim($(rows[x]).find(".field_259").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fabric:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_389").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Clr:</b></td><td>" + $.trim($(rows[x]).find(".field_260").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Length:</b></td><td>" + $.trim($(rows[x]).find(".field_261").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_258").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fascia:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_388").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
            x += inc;
        }

        if ($.trim($(rows[x]).find(".field_145").text()) == "DBL ROLL LNK 2"
            || $.trim($(rows[x]).find(".field_145").text()) == "DBL ROLL LNK 3"
            || $.trim($(rows[x]).find(".field_145").text()) == "DBL ROLL LNK 4") {

            var BackRoller = "";
            var inc = 0;
            if (x + 1 < rows.length) {
                if ($.trim($(rows[x + 1]).find(".field_486").text()) == "Back Roller") {
                    BackRoller = $.trim($(rows[x + 1]).find(".field_389").text());

                }
            }

            var Linked2 = "";
            var Linked3 = "";
            var Linked4 = "";


            var Linked2_D = "";
            var Linked3_D = "";
            var Linked4_D = "";
            var CompleteWidth = 0;

            var inc = 0;
            CompleteWidth = parseFloat($.trim($(rows[x]).find(".field_956").text()).replace(',', ''));

            if (x + 2 < rows.length) {
                if ($.trim($(rows[x + 2]).find(".field_501").text()) == "2") {
                    Linked2 = $.trim($(rows[x + 2]).find(".field_956").text());
                    Linked2_D = $.trim($(rows[x + 2]).find(".field_258").text());
                    CompleteWidth += parseFloat($.trim($(rows[x + 2]).find(".field_956").text()).replace(',', ''));
                    inc += 2;
                }
            }
            if (x + 4 < rows.length) {
                if ($.trim($(rows[x + 4]).find(".field_501").text()) == "3") {
                    Linked3 = $.trim($(rows[x + 4]).find(".field_956").text());
                    Linked3_D = $.trim($(rows[x + 4]).find(".field_258").text());
                    CompleteWidth += parseFloat($.trim($(rows[x + 4]).find(".field_956").text()).replace(',', ''));
                    inc += 2;
                }
            }
            if (x + 6 < rows.length) {
                if ($.trim($(rows[x + 6]).find(".field_501").text()) == "4") {
                    Linked4 = $.trim($(rows[x + 6]).find(".field_956").text());
                    Linked4_D = $.trim($(rows[x + 6]).find(".field_258").text());
                    CompleteWidth += parseFloat($.trim($(rows[x + 6]).find(".field_956").text()).replace(',', ''));
                    inc += 2;
                }
            }


            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380' ><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + CompleteWidth.toLocaleString('en') + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9; width:88px;'><b>L F/W 1:</b></td><td colspan=3 >" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>L F/W 2:</b></td><td >" + Linked2 + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>L F/W 3:</b></td><td >" + Linked3 + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>L F/W 4:</b></td><td>" + Linked4 + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9; width: 88px;'><b>Draw 1:</b></td><td colspan=3 >" + $.trim($(rows[x]).find(".field_258").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw 2:</b></td><td >" + Linked2_D + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw 3:</b></td><td >" + Linked3_D + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw 4:</b></td><td>" + Linked4_D + "</td></tr>";



            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_391").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Colour:</b></td><td>" + $.trim($(rows[x]).find(".field_259").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Front Roller:</b></td><td>" + $.trim($(rows[x]).find(".field_389").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Clr:</b></td><td>" + $.trim($(rows[x]).find(".field_260").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Back Roller:</b></td><td>" + BackRoller + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Length:</b></td><td>" + $.trim($(rows[x]).find(".field_261").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_258").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fascia:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_388").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
            x += inc;
            x++;
        }

        //for Double Rollers
        if ($.trim($(rows[x]).find(".field_145").text()) == "Double Rollers") {

            var BackRoller = "";
            var inc = 0;
            if (x + 1 < rows.length) {
                if ($.trim($(rows[x + 1]).find(".field_486").text()) == "Back Roller") {
                    BackRoller = $.trim($(rows[x + 1]).find(".field_389").text());
                    inc = 1;
                }
            }
            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380' ><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_391").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Colour:</b></td><td>" + $.trim($(rows[x]).find(".field_259").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Front Roller:</b></td><td >" + $.trim($(rows[x]).find(".field_389").text()) + "</td>";
            // ListHtml += "<td  style='background: #D9D9D9;'><b>Back Roller:</b></td><td>" + BackRoller + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Clr:</b></td><td>" + $.trim($(rows[x]).find(".field_260").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Back Roller:</b></td><td>" + BackRoller + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Chain Lth:</b></td><td>" + $.trim($(rows[x]).find(".field_261").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_258").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fascia:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_388").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
            x += inc;
        }

        // for Panel glides 
        if ($.trim($(rows[x]).find(".field_145").text()) == "Panel glides") {

            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380' ><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_379").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Vertical Track:</b></td><td>" + $.trim($(rows[x]).find(".field_349").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fabric:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_389").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Channel:</b></td><td>" + $.trim($(rows[x]).find(".field_396").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>No of Panels:</b></td><td>" + $.trim($(rows[x]).find(".field_397").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_386").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Fascia:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_388").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind Type:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";

        }
        // for Curtain and double curtain
        console.log(rows);
        if ($.trim($(rows[x]).find(".field_121").text()) == "Curtain") {

            var System2 = "";
            var z = 0;
            //console.log($.trim($(rows[x]).find(".field_122").text()), $.trim($(rows[x + 2]).find(".field_122").text()), x);

            if (x <= rows.length - 2) {
                // console.log($.trim($(rows[x]).find(".field_122").text()), $.trim($(rows[x + 1]).find(".field_122").text()), x);
                if ($.trim($(rows[x]).find(".field_122").text()) == $.trim($(rows[x + 1]).find(".field_122").text())) {
                    System2 = $.trim($(rows[x + 1]).find(".field_205").text());//+ " " + $.trim($(rows[x + 1]).find(".field_141").text())
                    z = 1;
                }
                if (x <= rows.length - 3) {
                    //console.log($.trim($(rows[x]).find(".field_122").text()), $.trim($(rows[x + 2]).find(".field_122").text()), x);
                    if ($.trim($(rows[x]).find(".field_122").text()) == $.trim($(rows[x + 2]).find(".field_122").text())) {
                        System2 = $.trim($(rows[x + 2]).find(".field_205").text());//+ " " + $.trim($(rows[x + 2]).find(".field_141").text())
                        z = 2;

                    }
                }
            }


            CurrentCurtain = $.trim($(rows[x]).find(".field_122").text());
            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380'><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_124").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fittings</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_140").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>System 1:</b></td><td colspan=3>" + (($.trim($(rows[x]).find(".field_485").text()) == "YES") ? "Existing - " : "") + $.trim($(rows[x]).find(".field_205").text());//+ " " + $.trim($(rows[x]).find(".field_141").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Color:</b></td><td>" + $.trim($(rows[x]).find(".field_143").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>System 2:</b></td><td colspan=3>" + System2 + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Tiebacks:</b></td><td>" + $.trim($(rows[x]).find(".field_380").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Returns:</b></td><td>" + (($.trim($(rows[x]).find(".field_493").text()).replace(/   /g, "").replace(/  /g, "").replace(/ /g, "") == "L0+R0") ? "" : $.trim($(rows[x]).find(".field_493").text())) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Pelmet:</b></td><td>" + $.trim($(rows[x]).find(".field_382").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Opening:</b></td><td>" + $.trim($(rows[x]).find(".field_146").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Flick Sticks:</b></td><td>" + $.trim($(rows[x]).find(".field_381").text()) + "</td>";
           
            ListHtml += "<td  style='background: #D9D9D9;'><b>Bracket Covers:</b></td><td>" + (($.trim($(rows[x]).find(".field_433").text())=="")?"No":"Yes") + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Item:</b></td><td>" + $.trim($(rows[x]).find(".field_121").text()) + "</td></tr>";


            ListHtml += "</table></td>";

            x += z;


            //ListHtml += "<td><table><tr><td>Room</td><td><b>" + $.trim($(rows[x]).find(".field_122").text()) + "</b></td><td><b>Type:</b></td><td>" + $.trim($(rows[x]).find(".field_371").text()) + "</td></tr></table></td>";
        }
        // for Fauxwood venetians
        if ($.trim($(rows[x]).find(".field_145").text()) == "Fauxwood venetians") {

            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380'><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_395").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Blade Type:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_491").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blade Size:</b></td><td>" + $.trim($(rows[x]).find(".field_345").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            //ListHtml += "<td  style='background: #D9D9D9;'><b>Comment:</b></td><td>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Hold Down:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_355").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_386").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=7>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            //ListHtml += "<td  style='background: #D9D9D9;'><b>Frame:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_400").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
        }
        // for Aluminium venetians
        if ($.trim($(rows[x]).find(".field_145").text()) == "Aluminium venetians") {

            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380'><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_956").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_395").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Recess:</b></td><td>" + $.trim($(rows[x]).find(".field_387").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Blade Type:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_494").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blade Size:</b></td><td>" + $.trim($(rows[x]).find(".field_345").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            //ListHtml += "<td  style='background: #D9D9D9;'><b>Comment:</b></td><td>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Hold Down:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_355").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Draw:</b></td><td>" + $.trim($(rows[x]).find(".field_386").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=7>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            //ListHtml += "<td  style='background: #D9D9D9;'><b>Frame:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_400").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blind:</b></td><td>" + $.trim($(rows[x]).find(".field_145").text()) + "</td></tr>";


            ListHtml += "</table></td>";
        }
        // For Shutter 
        if ($.trim($(rows[x]).find(".field_121").text()) == "Shutter") {


            var System2 = "";
            var z = 0;

            if (x <= rows.length - 2) {

                if ($.trim($(rows[x + 1]).find(".field_405").text()) == "NO" && $.trim($(rows[x]).find(".field_122").text()) == $.trim($(rows[x + 1]).find(".field_122").text())) {
                    System2 = $.trim($(rows[x + 1]).find(".field_204").text());
                    z = 1;
                }
                else if (x <= rows.length - 3) {

                    if ($.trim($(rows[x]).find(".field_122").text()) == $.trim($(rows[x + 2]).find(".field_122").text())) {
                        System2 = $.trim($(rows[x + 2]).find(".field_204").text());
                        z = 2;
                    }
                }
            }


            CurrentCurtain = $.trim($(rows[x]).find(".field_122").text());
            ListHtml += "<td  style='border-bottom: none; border-top: none;height: 30px;' ><table class='kn-table kn-table-table is-bordered table_380'><tr>";
            ListHtml += "<td style='background: #D9D9D9;width:88px;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9; width:87px;'><b>Position:</b></td><td style='width:170px;' >" + $.trim($(rows[x]).find(".field_371").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 125px;'><b>F/W:</b></td><td style='width:400px;'>" + $.trim($(rows[x]).find(".field_383").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;' style='width: 160px;'>" + $.trim($(rows[x]).find(".field_124").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width: 110px;'><b>Fitting:</b></td><td  style='width:200px;'>" + $.trim($(rows[x]).find(".field_335").text()) + "</td></tr>";
            ListHtml += "<tr><td colspan=11></td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Above:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_498").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Supplier:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_481").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Color:</b></td><td>" + $.trim($(rows[x]).find(".field_478").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Left:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_133").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Name:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_204").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Blade Wth:</b></td><td>" + $.trim($(rows[x]).find(".field_479").text()) + "</td></tr>";


            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>OH Right:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_134").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Frame Type:</b></td><td  colspan=3 >" + $.trim($(rows[x]).find(".field_489").text()) + "</td>";
            //ListHtml += "<td  style='background: #D9D9D9;'><b>Pelmet:</b></td><td>" + $.trim($(rows[x]).find(".field_382").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Opening:</b></td><td>" + $.trim($(rows[x]).find(".field_146").text()) + "</td></tr>";

            ListHtml += "<tr><td  style='background: #D9D9D9;'><b>Comment:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_402").text()) + "</td>";

            ListHtml += "<td  style='background: #D9D9D9;'><b>Layout Code:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_488").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Item:</b></td><td>" + $.trim($(rows[x]).find(".field_121").text()) + "</td></tr>";


            ListHtml += "</table></td>";

            x += z;
        }

        ListHtml += "</tr>";
        ListHtml += "<tr><td  style='border-bottom: none; border-top: none;height: 30px;' ></td></tr>";


    }
    ListHtml += "</table>";
    $(obj).parent().before(ListHtml);;
    $(obj).hide();
});

var PreviousRoom = "";
$(document).on('knack-view-render.view_380', function (event, view, data) {
    PreviousRoom = "";
    var rows = $("#view_380").find(".kn-list-item-container");
    var obj = $("#view_380 .kn-list-content");
    var ListHtml = "<table  class='kn-table kn-table-table is-bordered' id='table_380'>";

    for (var x = 0; x < rows.length; x++) {
        if (PreviousRoom == "" || PreviousRoom != $.trim($(rows[x]).find(".field_122 .kn-detail-body").text())) {
            PreviousRoom = $.trim($(rows[x]).find(".field_122 .kn-detail-body").text());
            ListHtml += "<tr>";

            ListHtml += "<td style='background: #bbbbbb;'><b>Room:</b></td><td style='width: 200px;' >" + $.trim($(rows[x]).find(".field_122 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9;'><b>Curtain No:</b></td><td>" + $.trim($(rows[x]).find(".field_373 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Company:</b></td><td>" + $.trim($(rows[x]).find(".field_390 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Fabric:</b></td><td >" + $.trim($(rows[x]).find(".field_457 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td   style='background: #D9D9D9;'><b>MTR:</b></td><td>" + (($.trim($(rows[x]).find(".field_307 .kn-detail-body").text()) == "False") ? $.trim($(rows[x]).find(".field_213 .kn-detail-body").text()) : $.trim($(rows[x]).find(".field_308 .kn-detail-body").text())) + "</td></tr>";





            ListHtml += "<td style='background: #D9D9D9;'><b>F/W:</b></td><td>" + $.trim($(rows[x]).find(".field_956 .kn-detail-body").text()) + " " + (($.trim($(rows[x]).find(".field_493 .kn-detail-body").text()).replace(/   /g, "").replace(/  /g, "").replace(/ /g, "").replace(/0/g, "") == "L+R") ? "" : $.trim($(rows[x]).find(".field_493 .kn-detail-body").text())) + "</td>";
            ListHtml += "<td style='background: #D9D9D9;'><b>Fabric Drops:</b></td><td>" + $.trim($(rows[x]).find(".field_456 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Heading:</b></td><td>" + $.trim($(rows[x]).find(".field_147 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Hooks:</b></td><td >" + $.trim($(rows[x]).find(".field_392 .kn-detail-body").text()) + "</td></tr>";


            ListHtml += "<tr>";

            ListHtml += "<td style='background: #D9D9D9;'><b>System 1:</b></td><td>" + (($.trim($(rows[x]).find(".field_485").text()) == "YES") ? "Existing - " : "") + $.trim($(rows[x]).find(".field_205 .kn-detail-body").text()) + "</td>";

            ListHtml += "<td style='background: #D9D9D9;'><b>Opening:</b></td><td>" + $.trim($(rows[x]).find(".field_146 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td   style='background: #D9D9D9;'><b>Exp Base Wght:</b></td><td>" + $.trim($(rows[x]).find(".field_891 .kn-detail-body").text()) + "</td>";

            ListHtml += "<td   style='background: #D9D9D9;'><b>Tieback:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_380 .kn-detail-body").text()) + "</td>";
            ListHtml += "<tr>";
            //ListHtml += "<td  style='background: #D9D9D9;'><b>No Curtains:</b></td><td colspan=3>" + $.trim($(rows[x]).find(".field_372 .kn-detail-body").text()) + "</td></tr>";

            if (rows.length > x + 1) {

                if (PreviousRoom != $.trim($(rows[x + 1]).find(".field_122 .kn-detail-body").text()))
                    ListHtml += "<tr><td colspan=10 style='border: none!important;height: 40px;'></td></tr>";
                else
                    ListHtml += "<tr><td colspan=10 style='border-left: none; border-right: none;    height: 15px;'></td></tr>";

            }
            //else
            //    ListHtml += "<tr><td colspan=10 style='border-left: none; border-right: none;    height: 30px;'></td></tr>";

        }
        else {

            PreviousRoom = $.trim($(rows[x]).find(".field_122 .kn-detail-body").text());
            ListHtml += "<tr>";

            ListHtml += "<td style='background: #D9D9D9;'><b>Curtain No:</b></td><td>" + $.trim($(rows[x]).find(".field_122 .kn-detail-body").text()) + " " + $.trim($(rows[x]).find(".field_373 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Attached:</b></td><td >" + $.trim($(rows[x]).find(".field_405 .kn-detail-body").text()) + "</td><td colspan=2></td>";
            ListHtml += "<td style='background: #D9D9D9;'><b>Fabric:</b></td><td >" + $.trim($(rows[x]).find(".field_457 .kn-detail-body").text()) + "</td>";

            ListHtml += "<td   style='background: #D9D9D9;'><b>MTR:</b></td><td>" + (($.trim($(rows[x]).find(".field_307 .kn-detail-body").text()) == "False") ? $.trim($(rows[x]).find(".field_213 .kn-detail-body").text()) : $.trim($(rows[x]).find(".field_308 .kn-detail-body").text())) + "</td></tr>";



            ListHtml += "<td style='background: #D9D9D9;'><b>System 2:</b></td><td>" + $.trim($(rows[x]).find(".field_205 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td style='background: #D9D9D9;'><b>Fabric Drops:</b></td><td>" + $.trim($(rows[x]).find(".field_456 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;width:120px;'><b>F/L:</b></td><td style='width: 160px;'>" + $.trim($(rows[x]).find(".field_955 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Heading:</b></td><td>" + $.trim($(rows[x]).find(".field_147 .kn-detail-body").text()) + "</td>";
            ListHtml += "<td  style='background: #D9D9D9;'><b>Hooks:</b></td><td >" + $.trim($(rows[x]).find(".field_392 .kn-detail-body").text()) + "</td></tr>";


            ListHtml += "<tr>";

            //ListHtml += "<tr><td colspan=10 style='border-left: none; border-right: none;    height: 30px;'></td></tr>";

            if (rows.length > x + 1) {
                if (PreviousRoom != $.trim($(rows[x + 1]).find(".field_122 .kn-detail-body").text()))
                    ListHtml += "<tr><td colspan=10 style='border: none!important;height: 40px;'></td></tr>";
                else
                    ListHtml += "<tr><td colspan=10 style='border-left: none; border-right: none;    height: 30px;'></td></tr>";

            }
            //else
            //    ListHtml += "<tr><td colspan=10 style='border-left: none; border-right: none;    height: 30px;'></td></tr>";

        }




    }
    ListHtml += "</table>";
    $(obj).parent().after(ListHtml);;
    $(obj).hide();
});


$(document).on('knack-view-render.view_378', function (event, view, data) {

    var url = '#quotes/quote-details/' + location.href.split('/')[location.href.split('/').length - 2] + '/'
    $("#view_378 .field_163 .kn-detail-body").html('<a href="' + url + '">' + $("#view_378 .field_163 .kn-detail-body").text() + '</a>');
});


$(document).on('knack-view-render.view_325', function (event, view, data) {
    var url = '#quotes/quote-details/' + location.href.split('/')[location.href.split('/').length - 2] + '/'
    $("#view_325 .field_163 .kn-detail-body").html('<a href="' + url + '">' + $("#view_325 .field_163 .kn-detail-body").text() + '</a>');
});

$("#view_173 .kn-link-2 , #view_714 .kn-link-2 , #view_520 .kn-link-2 , #view_749 .kn-link-2 ,  #view_788 .kn-link-2 ,  #view_522 .kn-link-2 , #view_547 .kn-link-2 , #view_557 .kn-link-2 , #view_566 .kn-link-2 , #view_603 .kn-link-2 , #view_664 .kn-link-2").live("click", function () {
    location.href = '#installworksheet/install-worksheet-details32/' + location.href.split('/')[location.href.split('/').length - 2];
});
var oUrl = "";

$("#view_173 .kn-link-3 , #view_714 .kn-link-3 , #view_520 .kn-link-3 , #view_749 .kn-link-3 ,  #view_788 .kn-link-3 , #view_522 .kn-link-3 , #view_547 .kn-link-3 , #view_557 .kn-link-3 , #view_566 .kn-link-3 , #view_603 .kn-link-3 , #view_664 .kn-link-3").live("click", function () {
    location.href = '#sewing-worksheet2/sewing-worksheet-details2/' + location.href.split('/')[location.href.split('/').length - 2];


});

var originalUrl = "";
$("#view_231 .kn-link-3").live("click", function () {

    var viewId = "view_577";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_529 .kn-link-3").live("click", function () {
    var viewId = "view_578";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});


$("#view_716 .kn-link-3").live("click", function () {
    var viewId = "view_726";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});




$("#view_537 .kn-link-3").live("click", function () {
    var viewId = "view_579";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_790 .kn-link-3").live("click", function () {
    var viewId = "view_806";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_769 .kn-link-3").live("click", function () {
    var viewId = "view_785";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

//view_769
$("#view_549 .kn-link-3").live("click", function () {
    var viewId = "view_580";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_559 .kn-link-3").live("click", function () {
    var viewId = "view_581";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_568 .kn-link-3").live("click", function () {

    var viewId = "view_706";

    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});


$("#view_231 .kn-link-5").live("click", function () {

    var viewId = "view_577";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_529 .kn-link-5").live("click", function () {
    var viewId = "view_578";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_716 .kn-link-5").live("click", function () {
    var viewId = "view_726";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_537 .kn-link-5").live("click", function () {
    var viewId = "view_579";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_790 .kn-link-5").live("click", function () {
    var viewId = "view_806";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_769 .kn-link-5").live("click", function () {
    var viewId = "view_785";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

//view_769

$("#view_549 .kn-link-5").live("click", function () {
    var viewId = "view_580";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_559 .kn-link-5").live("click", function () {
    var viewId = "view_581";
    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_568 .kn-link-5").live("click", function () {

    var viewId = "view_706";

    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});

$("#view_666 .kn-link-5").live("click", function () {

    var viewId = "view_697";

    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});


$("#view_666 .kn-link-3").live("click", function () {

    var viewId = "view_697";

    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});


$("#view_605 .kn-link-3").live("click", function () {

    var viewId = "view_696";

    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#quotes-pdf/room-quote-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});


$("#view_605 .kn-link-5").live("click", function () {

    var viewId = "view_583";

    var span = $("#" + viewId + " table tbody").find("tr")[0];
    var span1 = $("#" + viewId + " table tbody").find("tr")[0];
    originalUrl = location.href.split('#')[1];
    location.href = '#invoice-pdf/invoice-pdf-details/' + (($(span).attr("id") == undefined) ? $(span1).attr("id") : $(span).attr("id"));

});




$(document).on('knack-scene-render.scene_171', function (event, view, data) {
    $("#view_436 a.kn-link-2").attr("href", "#quotes/quote-details/" + location.href.split('/')[location.href.split('/').length - 2]);
});

$(document).on('knack-scene-render.scene_187', function (event, view, data) {
    $("#view_434 a.kn-link-2").attr("href", "#quotes/quote-details/" + location.href.split('/')[location.href.split('/').length - 2]);
});

$(document).on('knack-scene-render.scene_190', function (event, view, data) {

    var height = $("#view_405 table").height();

    height = height;

    //$("#view_405 .kn-table-wrapper").attr("style", "min-height: " + height + "px;max-height:" + height + "px; ");
    var idQuote = $(".field_220>.kn-detail-body>span>span>span").attr("class");
    $(".kn-back-link>a").attr("href", "#quotes/quote-details/" + idQuote);
    $("#view_427 a.kn-link-2").attr("href", "#quotes-details/view-quote-details5/" + idQuote);



    setTimeout(function () {
        $("#manualRow").removeAttr("style");
    }, 1000);

});

$(document).on('knack-scene-render.scene_296', function (event, view, data) {

    var height = $("#view_627 table").height();

    height = height;

    //$("#view_405 .kn-table-wrapper").attr("style", "min-height: " + height + "px;max-height:" + height + "px; ");
    var idQuote = Knack.models['view_684'].attributes.field_220_raw[0].id;

    $(".kn-back-link>a").attr("href", "#quotes/quote-details/" + idQuote);
    $("#view_620 a.kn-link-2").attr("href", "#invoice-details/invoice-details2/" + idQuote);




    setTimeout(function () {
        $("#manualRow").removeAttr("style");
    }, 1000);

});


$(document).on('knack-view-render.view_417', function (event, view, data) {
    var linedpages = $("#view_417 table").find("tr a[href*=quote-details3]");
    for (var x = 0; x < linedpages.length; x++) {
        var span = $(linedpages[x]).parent().parent().parent().find(".field_220>span>span")[0];

        $(linedpages[x]).attr("href", "#quotes-pdf/room-quote-details/" + $(span).attr("id"));
    }
});





$(document).on('knack-view-render.view_405', function (event, view, data) {

    setTimeout(function () {
        var Rows = $("#view_405 table tbody").find("tr");
        var initRow = 0;
        var Text = "";

        for (var x = 0; x < Rows.length; x++) {
            var currentRowText = $.trim($(Rows[x]).find(".field_458").text());

            if (currentRowText == "")
                currentRowText = $.trim($(Rows[x]).find(".field_122").text());
            else {

                $(Rows[x]).find(".field_420").html($(Rows[x]).find(".field_420").html().replace($.trim($(Rows[x]).find(".field_122").text()).replace(/&/g, '&amp;'), currentRowText));
            }
            var CurrentRowAmount = parseFloat($.trim($(Rows[x]).find(".field_294").text()).replace("$", "").replace(/,/g, ""));

            if (currentRowText != Text) {
                initRow = x;
                Text = currentRowText;
            }

            if (x != initRow) {
                var amt = parseFloat($.trim($(Rows[initRow]).find(".field_294").text()).replace("$", "").replace(/,/g, ""));

                var amtToDisplay = (amt + CurrentRowAmount).toLocaleString('en');
                var decimals = ".00";
                if (amtToDisplay.split('.').length > 1) {
                    if (amtToDisplay.split('.')[1].length == 1)
                        decimals = "0";
                    else
                        decimals = "";
                }
                $(Rows[initRow]).find(".field_294").text("$" + (amt + CurrentRowAmount).toLocaleString('en') + decimals);

                $(Rows[x]).css("display", "none");

            }
            if (x == Rows.length - 1) {
                $($(Rows[x]).find("td")[3]).hide();
            }

        }
        $("#view_405 table").attr("id", "sample_table");
        var objTotal = $(".kn-table-totals").find("td");
        $(objTotal[objTotal.length - 2]).hide();
        $(objTotal[objTotal.length - 1]).hide();
        //sortTable();

    }, 1000);
});

function sortTable() {
    var table, rows, switching, i, x, y, shouldSwitch;
    table = document.getElementById("sample_table");
    switching = true;
    /* Make a loop that will continue until
    no switching has been done: */
    while (switching) {
        // Start by saying: no switching is done:
        switching = false;
        rows = table.rows;
        /* Loop through all table rows (except the
        first, which contains table headers): */
        for (i = 1; i < (rows.length - 1); i++) {
            // Start by saying there should be no switching:
            shouldSwitch = false;
            /* Get the two elements you want to compare,
            one from current row and one from the next: */
            x = rows[i].getElementsByTagName("TD")[5];
            y = rows[i + 1].getElementsByTagName("TD")[5];
            // Check if the two rows should switch place:

            if (parseInt($(x).text()) > parseInt($(y).text())) {
                // If so, mark as a switch and break the loop:
                shouldSwitch = true;
                break;
            }
        }
        if (shouldSwitch) {
            /* If a switch has been marked, make the switch
            and mark that a switch has been done: */
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
        }
    }
}

function SortByOrder() {
    var rows = $("#view_405 #tbodyOld").find("tr");

    var minRw = 10000000;

    for (var x = 0; x < rows.length - 1; x++) {
        for (var y = 0; y < rows.length - 1; y++) {
            if ($(row[x]).is(":visible")) {
                if (parseInt($.trim($(row[x]).find(".field_406").text())) < minRw) {

                }
            }
        }
    }
}
$(document).on('knack-view-render.view_397', function (event, view, data) {
    var month = ['Jan', 'Feb', 'Mar', 'April', 'May', 'June', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var today = new Date();
    var dd = today.getDate();
    var mm = today.getMonth() + 1; //January is 0!

    var yyyy = today.getFullYear();
    if (dd < 10) {
        dd = '0' + dd;
    }

    var today = dd + ' ' + month[mm - 1] + ' ' + yyyy;

    $(".field_886 .kn-detail-body").html(today);

});


$("#view_427 a.kn-link-1").live("click", function () {
    $("#view_405 .kn-table-wrapper").css("height", "auto");
    window.print();
})

$("#view_620 a.kn-link-1").live("click", function () {
    $("#view_627 .kn-table-wrapper").css("height", "auto");
    window.print();
})
var totalRcdlength = 0;

$("#view_535 .kn-link-2").live("click", function () {

    var view_id = "view_179";


    var rcds = Knack.models["view_179"].data.models;
    totalRcdlength = rcds.length;

    for (var x = 0; x < rcds.length; x++) {
        Knack.showSpinner();
        updateCurtainAll(rcds[x].attributes, view_id);
    }

});

function updateCurtainAll(record, view_id) {

    var dt = {};

    var TrackName = "";
    try {
        TrackName = record.field_205_raw[0].identifier;
    }
    catch (err) { }
    var width = record.field_123_raw;
    //var B_Type = record.field_144;
    //var Track = record.field_437;
    var TrackFitting = record.field_140;
    var TrackControl = record.field_141;

    var foundCost = 0;

    for (var x = 0; x < _curtainLab.length; x++) {
        if (_curtainLab[x].field_184 == record.field_965) {
            dt.field_206 = [];
            dt.field_206.push(_curtainLab[x].id);
        }
    }

    for (var x = 0; x < _installLab.length; x++) {
        if (_installLab[x].field_185 == record.field_966) {
            dt.field_207 = [];
            dt.field_207.push(_installLab[x].id);
        }
    }
    for (var x = 0; x < Track_Cost_Matrix.length; x++) {


        if (record.field_485 == "NO") {
            if (Track_Cost_Matrix[x].field_425_raw >= width
                && $.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                //&& Track_Cost_Matrix[x].field_427.toLowerCase().replace("mm", "") == (B_Type).toString().toLowerCase().replace("mm", "")
                //&& Track_Cost_Matrix[x].field_428.toLowerCase() == Track.toLowerCase() 
            ) {
                foundCost = 1;
                var cost = Track_Cost_Matrix[x].field_431_raw;
                UpdateCost(cost, record, dt);


                break;
            }
        }
    }
    if (foundCost == 0) {
        UpdateCost(0, record, dt);
    }
}
function updateVal(record) {
    totalRcdlength = 1;

    var data = {};
    var TrackName = "";

    try {
        TrackName = record.field_205_raw[0].identifier;
    }
    catch (err) { }
    var width = record.field_123_raw;
    //var B_Type = record.field_144;
    //var Track = record.field_437;
    var TrackFitting = record.field_140;
    var TrackControl = record.field_141;

    var foundCost = 0;

    for (var x = 0; x < Track_Cost_Matrix.length; x++) {


        if (record.field_485 == "NO") {
            if (Track_Cost_Matrix[x].field_425_raw >= width
                && $.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                //&& Track_Cost_Matrix[x].field_427.toLowerCase().replace("mm", "") == (B_Type).toString().toLowerCase().replace("mm", "")
                //&& Track_Cost_Matrix[x].field_428.toLowerCase() == Track.toLowerCase()
                //&& Track_Cost_Matrix[x].field_429.toLowerCase() == TrackFitting.toLowerCase()
                //&& Track_Cost_Matrix[x].field_430.toLowerCase() == TrackControl.toLowerCase()
            ) {
                foundCost = 1;
                var cost = Track_Cost_Matrix[x].field_431_raw;
                var data = {};
                data.field_216 = cost;
                UpdateCost(cost, record, data);


                break;
            }
        }
    }
    if (foundCost == 0) {
        var data = {};
        data.field_216 = 0;
        UpdateCost(0, record, data);
    }
}
var view_new = "";
var rcdid = "";
var runtime = 0;
var trigger999 = 0;
var trigger2nd = 0;
$("#view_179 .field_205").live("click", function () {
    trigger2nd = 1;
});
$(document).on('knack-record-create.view_174 , knack-cell-update.view_180_1 , knack-cell-update.view_175 , knack-cell-update.view_287 , knack-cell-update.view_179  , knack-cell-update.view_178_1', function (event, view, record) {
    rcdid = record.id;
    runtime = 0;
    Knack.showSpinner();
    var obj = $("#" + view.key + " table #" + rcdid + " span.col-5 a");
    if (trigger2nd == 1)
        location.href = $(obj).attr("href");
    trigger2nd = 0;
    //if(rcds[x].attributes.id==rcdid)
    updateVal(record);


});


function UpdateCost(cost, record, data) {

    data.field_216 = cost;
    $.ajax({
        url: 'https://us-east-1-renderer-write.knack.com/v1/scenes/scene_448/views/view_971/records/' + record.id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            totalRcdlength--;
            if (totalRcdlength <= 0) {
                try {
                    Knack.views["view_178"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_179"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_180"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_175"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_287"].model.fetch();
                }
                catch (err) { }
                Knack.hideSpinner();
            }

        },
        error: function (err) {
            runtime++;
            if (runtime < 10)
                UpdateCost(cost, record, data);

        }
    });
}
var TrackName = "";
/*
$("table tr td.field_437").live("click", function () {
    var view = Knack.models["view_179"].data.models;

    TrackName = view[this.parentNode.rowIndex - 1].attributes.field_205_raw[0].identifier;

    setTimeout(function () {
        var Options_TNumber = $("#view_179_celleditor-field_437").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            //$(Options_TNumber[y]).hide();
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {

                if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                    && Track_Cost_Matrix[x].field_428.toLowerCase() == $.trim($(Options_TNumber[y]).html()).toLowerCase()
                ) {
                    found = 1;
                    //$(Options_TNumber[y]).show();
                    break;
                }

            }
            if (found == 0) {
                $(Options_TNumber[y]).remove();
            }
        }

    }, 1000);

});

*/

$("table tr td.field_140").live("click", function () {
    return false;
    var view = Knack.models["view_179"].data.models;

    TrackName = view[this.parentNode.rowIndex - 1].attributes.field_205_raw[0].identifier;

    setTimeout(function () {
        var Options_TNumber = $("#view_179_celleditor-field_140").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {

                if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                    && Track_Cost_Matrix[x].field_429.toLowerCase() == $.trim($(Options_TNumber[y]).html()).toLowerCase()
                ) {
                    found = 1;
                    //$(Options_TNumber[y]).show();
                    break;
                }

            }
            if (found == 0) {
                $(Options_TNumber[y]).remove();
            }
        }

    }, 1000);

});


$("table tr td.field_141").live("click", function () {
    return false;
    var view = Knack.models["view_179"].data.models;

    TrackName = view[this.parentNode.rowIndex - 1].attributes.field_205_raw[0].identifier;

    setTimeout(function () {
        var Options_TNumber = $("#view_179_celleditor-field_141").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {

                if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                    && Track_Cost_Matrix[x].field_430.toLowerCase() == $.trim($(Options_TNumber[y]).html()).toLowerCase()
                ) {
                    found = 1;
                    //$(Options_TNumber[y]).show();
                    break;
                }

            }
            if (found == 0) {
                $(Options_TNumber[y]).remove();
            }
        }

    }, 1000);

});


$("table tr td.field_144").live("click", function () {
    var view = Knack.models["view_179"].data.models;

    TrackName = view[this.parentNode.rowIndex - 1].attributes.field_205_raw[0].identifier;
    //alert(TrackName);


    setTimeout(function () {
        var Options_TNumber = $("#view_179_celleditor-field_144").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {
                if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())) {
                    //console.log(Track_Cost_Matrix[x].field_427.toLowerCase() , $.trim($(Options_TNumber[y]).html()).toLowerCase());
                    console.log($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()), $.trim(TrackName.toLowerCase()));
                    if ($.trim(Track_Cost_Matrix[x].field_427.toLowerCase()) == $.trim($(Options_TNumber[y]).html()).toLowerCase()) {
                        found = 1;
                        //$(Options_TNumber[y]).show();
                        break;
                    }
                }

            }
            if (found == 0) {
                $(Options_TNumber[y]).remove();
            }
        }

    }, 1000);

});
/*
$("#view_179_celleditor-field_437").live("click", function () {
    // var Options_TNumber = $("#view_179_celleditor-field_437").find("option");

});
*/
$(document).on('knack-view-render.view_174', function (event, view, data) {
    /*
    $("#view_174-field_437").live("change", function () {

        document.getElementById('view_174-field_205').value = "";
        $("#view_174-field_205").trigger("liszt:updated");
    });
    */
    $("#view_174-field_205").chosen().change(function () {

        var TrackNameID = $.trim($(this).val());
        var objectSelect = $("#view_174-field_205").find("option");
        //var track = $.trim($("#view_174-field_437").val());

        for (var x = 0; x < objectSelect.length; x++) {
            if ($(objectSelect[x]).val() == TrackNameID) {
                TrackName = $.trim($(objectSelect[x]).html());
            }
        }

        var Options_TNumber = $("#view_174-field_144").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {
                if (1 == 1) {
                    if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                        && Track_Cost_Matrix[x].field_427.toLowerCase() == $.trim($(Options_TNumber[y]).html()).toLowerCase()
                    ) {
                        found = 1;
                        //$(Options_TNumber[y]).show();
                        break;
                    }
                }

            }

            if (found == 0) {
                $(Options_TNumber[y]).attr("style", "display:none;");
            }
            else {
                $(Options_TNumber[y]).attr("style", "display:block;");
            }
        }


        var Options_TNumber = $("#view_174-field_141").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {
                if (1 == 1) {

                    if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                        && Track_Cost_Matrix[x].field_430.toLowerCase() == $.trim($(Options_TNumber[y]).html()).toLowerCase()
                    ) {
                        found = 1;
                        //$(Options_TNumber[y]).show();
                        break;
                    }
                }

            }

            if (found == 0) {
                $(Options_TNumber[y]).attr("style", "display:none;");
            }
            else {
                $(Options_TNumber[y]).attr("style", "display:block;");
            }
        }


        var Options_TNumber = $("#view_174-field_140").find("option");

        for (var y = 1; y < Options_TNumber.length; y++) {
            var found = 0;
            for (var x = 0; x < Track_Cost_Matrix.length; x++) {
                if (1 == 1) {
                    if ($.trim(Track_Cost_Matrix[x].field_426.toLowerCase()) == $.trim(TrackName.toLowerCase())
                        && Track_Cost_Matrix[x].field_429.toLowerCase() == $.trim($(Options_TNumber[y]).html()).toLowerCase()
                    ) {
                        found = 1;
                        //$(Options_TNumber[y]).show();
                        break;
                    }
                }
            }

            if (found == 0) {
                $(Options_TNumber[y]).attr("style", "display:none;");
            }
            else {
                $(Options_TNumber[y]).attr("style", "display:block;");
            }
        }

    });
});



$("#view_434 a.kn-link-1 , #view_436 a.kn-link-1").live("click", function () {
    //$("#view_405 .kn-table-wrapper").css("height", "auto");
    window.print();
})


$(document).on('knack-record-create.view_222', function (event, view, record) {
    var object = {};
    object.field_453 = record.field_243;

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_47/records',
        type: 'POST',
        data: object,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
        }
    });
});




$(document).on('knack-view-render.view_455', function (event, view, data) {
});

//  Check First Room / window Combination
$(document).on('knack-scene-render.scene_251', function (event, view, records) {
    ObjectIds = [];
    var OldText = "";
    var OldNameCom = "";

    var view = Knack.models["view_455"].data.models;
    for (var x = 0; x < view.length; x++) {
        var data = view[x].attributes;
        var currentText = data.field_122;
        var currentNameCom = data.field_458;
        var currentAmount = data.field_294_raw;

        if (currentNameCom != "")
            currentText = currentNameCom;

        if (OldText == "") {

            OldText = currentText;
            OldNameCom = currentNameCom;

            var found = 0;
            for (y = 0; y < ObjectIds.length; y++) {
                if (ObjectIds[y].id == data.id) {
                    found = 1;

                }
            }
            if (found == 0) {
                var obj = {};
                obj.id = data.id;
                obj.name = currentNameCom;
                obj.text = currentText;
                obj.TotalAmount = currentAmount;
                var foundText = 0;
                for (var t = 0; t < ObjectIds.length; t++) {

                    if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                        foundText = 1;

                    }
                }
                if (foundText == 0) {
                    ObjectIds.push(obj);
                }
            }
        }
        else if (currentNameCom == "" && OldText != currentText) {
            OldText = currentText;
            OldNameCom = currentNameCom;

            var found = 0;
            for (y = 0; y < ObjectIds.length; y++) {
                if (ObjectIds[y].id == data.id) {
                    found = 1;

                }
            }

            if (found == 0) {

                var obj = {};
                obj.id = data.id;
                obj.name = currentNameCom;
                obj.text = currentText;
                obj.TotalAmount = currentAmount;
                var foundText = 0;
                for (var t = 0; t < ObjectIds.length; t++) {

                    if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                        foundText = 1;
                        if (ObjectIds[t].ids == undefined)
                            ObjectIds[t].ids = [];
                        ObjectIds[t].ids.push(data.id);
                        ObjectIds[t].TotalAmount += obj.TotalAmount;

                    }
                }
                if (foundText == 0) {
                    ObjectIds.push(obj);
                }
            }
        }
        else if (currentNameCom != "" && currentNameCom != OldNameCom) {
            OldText = currentText;
            OldNameCom = currentNameCom;
            var found = 0;
            for (y = 0; y < ObjectIds.length; y++) {
                if (ObjectIds[y].id == data.id) {
                    found = 1;

                }
            }
            if (found == 0) {

                var obj = {};
                obj.id = data.id;
                obj.name = currentNameCom;
                obj.text = currentText;
                obj.TotalAmount = currentAmount;
                var foundText = 0;
                for (var t = 0; t < ObjectIds.length; t++) {

                    if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                        foundText = 1;
                        if (ObjectIds[t].ids == undefined)
                            ObjectIds[t].ids = [];
                        ObjectIds[t].ids.push(data.id);
                        ObjectIds[t].TotalAmount += obj.TotalAmount;

                    }
                }
                if (foundText == 0) {
                    ObjectIds.push(obj);
                }

            }
        }
        else {
            var obj = {};
            obj.id = data.id;
            obj.name = currentNameCom;
            obj.text = currentText;
            obj.TotalAmount = currentAmount;

            for (var t = 0; t < ObjectIds.length; t++) {

                if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                    foundText = 1;
                    if (ObjectIds[t].ids == undefined)
                        ObjectIds[t].ids = [];
                    ObjectIds[t].ids.push(data.id);
                    ObjectIds[t].TotalAmount += obj.TotalAmount;

                }
            }

        }
    }

    var view_407 = Knack.models["view_407"].data.models;
    var view_454 = Knack.models["view_454"].data.models;
    var view_808 = Knack.models["view_808"].data.models;
    var view_809 = Knack.models["view_809"].data.models;
    var view_478 = Knack.models["view_478"].data.models;

    for (var x = 0; x < view_407.length; x++) {
        var data = view_407[x].attributes;
        var found = 0;
        var pos = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;

                $($($("#view_407 table tbody").find("tr")[x]).find(".field_294")[1]).html('$' + ObjectIds[y].TotalAmount.toFixed(2));
            }
        }
        for (var y = 0; y < ObjectIds.length; y++) {
            try {
                var dataIds = ObjectIds[y].ids;
                try {
                    for (var r = 0; r < dataIds.length; r++) {
                        if (dataIds[r] == data.id) {
                            pos = y;
                        }
                    }
                }
                catch (err) { }
            }
            catch (err) { }
        }

        if (found == 0) {

            $("#view_407 tbody").find("#" + data.id).find(".field_418").attr("style", "background-color: #cccccc;");
            $("#view_407 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
            $("#view_407 tbody").find("#" + data.id).attr("class", "needTohide");
            $($($("#view_407 table tbody").find("tr")[x]).find(".field_294")[1]).html("");
        }

    }
    HideShowDuplicates();

    for (var x = 0; x < view_454.length; x++) {
        var data = view_454[x].attributes;
        var found = 0;
        var pos = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;

                $($($("#view_454 table tbody").find("tr")[x]).find(".field_294")[1]).html('$' + ObjectIds[y].TotalAmount.toFixed(2));
            }
        }
        for (var y = 0; y < ObjectIds.length; y++) {
            var dataIds = ObjectIds[y].ids;
            try {
                for (var r = 0; r < dataIds.length; r++) {
                    if (dataIds[r] == data.id) {
                        pos = y;
                    }
                }
            }
            catch (err) { }
        }

        if (found == 0) {

            $("#view_454 tbody").find("#" + data.id).find(".field_418").attr("style", "background-color: #cccccc;");
            $("#view_454 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
            $("#view_454 tbody").find("#" + data.id).find(".field_1034").attr("style", "background-color: #cccccc;");
            $("#view_454 tbody").find("#" + data.id).find(".field_1035").attr("style", "background-color: #cccccc;");
            $("#view_454 tbody").find("#" + data.id).attr("class", "needTohide");
            $($($("#view_454 table tbody").find("tr")[x]).find(".field_294")[1]).html("");
        }

    }
    HideShowDuplicates();


    for (var x = 0; x < view_808.length; x++) {
        var data = view_808[x].attributes;
        var found = 0;
        var pos = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;
                $($($("#view_808 table tbody").find("tr")[x]).find(".field_294")[1]).html('$' + ObjectIds[y].TotalAmount.toFixed(2));
            }
        }
        for (var y = 0; y < ObjectIds.length; y++) {
            var dataIds = ObjectIds[y].ids;
            try {
                for (var r = 0; r < dataIds.length; r++) {
                    if (dataIds[r] == data.id) {
                        pos = y;
                    }
                }
            }
            catch (err) { }

        }
        if (found == 0) {
            console.log($("#view_407 tbody").find("#" + data.id));
            $("#view_808 tbody").find("#" + data.id).find(".field_418").attr("style", "background-color: #cccccc;");
            $("#view_808 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
            $("#view_808 tbody").find("#" + data.id).find(".field_1034").attr("style", "background-color: #cccccc;");
            $("#view_808 tbody").find("#" + data.id).find(".field_1035").attr("style", "background-color: #cccccc;");
            $("#view_808 tbody").find("#" + data.id).attr("class", "needTohide");
            $($($("#view_808 table tbody").find("tr")[x]).find(".field_294")[1]).html("");
        }
    }
    HideShowDuplicates();
    for (var x = 0; x < view_809.length; x++) {
        var data = view_809[x].attributes;
        var found = 0;
        var pos = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;
                $($($("#view_809 table tbody").find("tr")[x]).find(".field_294")[1]).html('$' + ObjectIds[y].TotalAmount.toFixed(2));
            }
        }
        for (var y = 0; y < ObjectIds.length; y++) {
            var dataIds = ObjectIds[y].ids;
            try {
                for (var r = 0; r < dataIds.length; r++) {
                    if (dataIds[r] == data.id) {
                        pos = y;
                    }
                }
            }
            catch (err) { }

        }
        if (found == 0) {

            $("#view_809 tbody").find("#" + data.id).find(".field_418").attr("style", "background-color: #cccccc;");
            $("#view_809 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
            $("#view_809 tbody").find("#" + data.id).find(".field_1034").attr("style", "background-color: #cccccc;");
            $("#view_809 tbody").find("#" + data.id).find(".field_1035").attr("style", "background-color: #cccccc;");
            $("#view_809 tbody").find("#" + data.id).attr("class", "needTohide");
            $($($("#view_809 table tbody").find("tr")[x]).find(".field_294")[1]).html("");

        }
    }
    HideShowDuplicates();


    for (var x = 0; x < view_478.length; x++) {
        var data = view_478[x].attributes;
        var found = 0;
        var pos = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;
                $($($("#view_478 table tbody").find("tr")[x]).find(".field_294")[1]).html('$' + ObjectIds[y].TotalAmount.toFixed(2));
            }
        }
        for (var y = 0; y < ObjectIds.length; y++) {
            var dataIds = ObjectIds[y].ids;
            try {
                for (var r = 0; r < dataIds.length; r++) {
                    if (dataIds[r] == data.id) {
                        pos = y;
                    }
                }
            }
            catch (err) { }

        }
        if (found == 0) {

            $("#view_478 tbody").find("#" + data.id).find(".field_418").attr("style", "background-color: #cccccc;");
            $("#view_478 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
            $("#view_478 tbody").find("#" + data.id).find(".field_1034").attr("style", "background-color: #cccccc;");
            $("#view_478 tbody").find("#" + data.id).find(".field_1035").attr("style", "background-color: #cccccc;");
            $("#view_478 tbody").find("#" + data.id).attr("class", "needTohide");
            $($($("#view_478 table tbody").find("tr")[x]).find(".field_294")[1]).html("");

        }
    }
    HideShowDuplicates();
});

var clicked = 0;
$("td.field_419_z").live("click", function () {

    if (clicked == 0) {
        var colwidth = $("td.field_419").width() - 10;
        clicked = 1;
        var innertext = $.trim($(this).text());
        var rcdId = $(this).parent().attr("id");
        $(this).html("<textarea id='CustomTarea1' rcdId='" + rcdId + "'   >" + innertext + "</textarea>");
        $("#CustomTarea1").focus();
    }
});



$("#CustomTarea1").live("blur", function () {
    clicked = 0;
    var text = $(this).val();

    $(this).parent().html(text);
    var rcdId = $(this).attr("rcdId");
    var data = {};
    data.field_419 = text;

    UpdateRoomQuote(rcdId, data);
});


function UpdateRoomQuote(id, data) {

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

        }

    });
}


/* Print on detail page*/////

$("#view_769 .kn-link-4 , #view_231 .kn-link-4 , #view_529 .kn-link-4 , #view_716 .kn-link-4 , #view_790 .kn-link-4 , #view_537 .kn-link-4 , #view_549 .kn-link-4 , #view_559 .kn-link-4 , #view_568 .kn-link-4 , #view_666 .kn-link-4 , #view_605 .kn-link-4").live("click", function () {
    window.print();
});



$(document).on('knack-view-render.view_158', function (event, view, data) {
    var objects = $("#view_158 table").find("tr .col-8 a");
    for (var x = 0; x < objects.length; x++) {
        $(objects[x]).attr("href", "javascript:void(0)");
        $(objects[x]).attr("CustomClick", "yes");
    }


});

$(document).on('knack-view-render.view_856', function (event, view, data) {
    var cols = $("#view_856 table").find("tr").find("th");

    var objects = $("#view_856 table").find("tr .col-" + (cols.length - 1) + " a");
    for (var x = 0; x < objects.length; x++) {
        $(objects[x]).attr("href", "javascript:void(0)");
        $(objects[x]).attr("CustomClick", "yes");
    }


});


var QuoteId = "";
$("a[CustomClick=yes]").live("click", function () {
    QuoteId = $(this).parent().parent().parent().attr("id");
    location.href = '#copy-quote/';
});

$(document).on('knack-view-render.view_458', function (event, view, data) {

    document.getElementById('view_458-field_464').value = QuoteId;
    $("#view_458-field_464").trigger("liszt:updated");
    $("#kn-input-field_464").attr("style", "visibility: hidden;height: 1px;");
});

var allIds = 'field_220,field_406,field_252,field_122,field_372,field_121,field_371,field_373,field_58,field_59,field_147,field_125,field_149,field_954,field_134,field_133,field_123,field_135,field_136,field_151,field_137,field_150,field_953,field_138,field_139,field_199,field_367,field_202,field_408,field_223,field_337,field_229,field_212,field_124,field_214,field_278,field_215,field_279,field_280,field_228,field_146,field_213,field_307,field_308,field_140,field_141,field_142,field_156,field_143,field_144,field_205,field_211,field_218,field_219,field_216,field_206,field_209,field_225,field_226,field_207,field_210,field_217,field_306,field_230,field_305,field_380,field_381,field_382,field_224,field_286_1,field_204,field_374,field_283,field_284,field_302,field_303,field_304,field_221,field_301,field_287,field_288,field_249,field_145,field_360,field_335,field_310,field_253,field_254,field_255,field_256,field_257,field_258,field_259,field_260,field_261,field_266,field_267,field_277,field_272,field_281,field_378,field_336,field_368,field_282,field_289,field_290,field_338,field_291,field_292,field_296,field_295,field_294,field_309,field_334,field_341,field_343,field_345,field_344,field_348,field_349,field_350,field_351,field_352,field_353,field_354,field_355,field_369,field_356,field_370,field_379,field_383,field_384,field_385,field_386,field_387,field_388,field_389,field_390,field_391,field_392,field_395,field_396,field_397,field_398,field_399,field_400,field_402,field_403,field_405,field_409,field_410,field_555,field_413,field_414,field_415,field_418,field_419,field_420,field_421,field_422,field_216,field_433,field_434,field_435,field_436,field_437,field_441,field_443,field_444,field_445,field_446,field_447,field_448,field_450,field_456,field_457,field_458,field_461,field_462'.split(',');


$(document).on('knack-record-create.view_458', function (event, view, record1) {
    var data = {};
    data.field_464 = [];
    data.field_464.push(QuoteId);
    $.ajax({
        url: 'https://us-east-1-renderer-write.knack.com/v1/scenes/scene_407/views/view_888/records/' + record1.id,
        type: 'PUT',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },
        data: data,
        success: function (res) {

            console.log(res.record);
            var QuoteId = res.record.id;
            var ClientId = record1.field_164_raw[0].id;

            var ParentId = res.record.field_464_raw[0].id;

            Knack.showSpinner();
            var urlToGetQuotes = 'https://us-api.knack.com/v1/objects/object_9/records?page=1&rows_per_page=1000&sort_field=field_406&sort_order=asc&filters=%7B%22match%22%3A%22and%22%2C%22rules%22%3A%5B%7B%22field%22%3A%22field_220%22%2C%22operator%22%3A%22is%22%2C%22value%22%3A%22' + ParentId + '%22%2C%22val_label%22%3A%2220180076%22%2C%22field_name%22%3A%22Quote+Number%22%7D%5D%7D&_=1534318519328';
            //var urlToGetQuotes_orderd = 'https://us-api.knack.com/v1/objects/object_9/records?page=1&rows_per_page=1000&sort_field=field_406&sort_order=asc&filters=%7B%22match%22%3A%22and%22%2C%22rules%22%3A%5B%7B%22field%22%3A%22field_220%22%2C%22operator%22%3A%22is%22%2C%22value%22%3A%22' + ParentId + '%22%2C%22val_label%22%3A%2220180037%22%2C%22field_name%22%3A%22Quote+Number%22%7D%5D%7D&_=1549516614712';

            $.ajax({
                url: urlToGetQuotes,
                type: 'GET',
                headers: {
                    'X-Knack-Application-Id': API_ID, // change to your app's API info
                    'X-Knack-REST-API-Key': API_Key
                },

                success: function (response) {
                    var rcds = response.records;
                    console.log(rcds);
                    if (rcds.length >= 1) {
                        CopyRecordsObeByOne(0, rcds, QuoteId, ClientId);
                    }
                }
            });
        }
    });
});


function CopyRecordsObeByOne(y, records, QuoteId, ClientId) {


    var data = {};
    var response = records[y];

    for (var x = 0; x < allFields.length; x++) {
        try {
            if (response[allFields[x]].toString().indexOf("span") > 0) {
                data[allFields[x]] = [];
                data[allFields[x]].push(response[allFields[x] + "_raw"][0].id);

            }
            else if (allFields[x] == "field_290" || allFields[x] == "") {
                data.field_290 = response.field_290_raw.replace(/<br \/>/g, '\n');
            }
            else if (allFields[x] == "field_287") {
                data.field_287 = response.field_287_raw.replace(/<br \/>/g, '\n');
            }
            else {
                var val = (response[allFields[x]]);
                if (val != undefined && val != "") {
                    try {
                        data[allFields[x]] = val.replace(/<br \/>/g, '\n');
                    }
                    catch (err) {
                        data[allFields[x]] = val;
                    }
                }
            }
        }
        catch (err) { }
    }

    data.field_435 = response.field_435_raw;
    data.field_285 = response.field_285_raw;
    data.field_290 = response.field_290_raw;
    data.field_287 = response.field_287_raw;

    data.field_220 = [];
    data.field_220.push(QuoteId);

    data.field_252 = [];
    data.field_252.push(ClientId);

    //data.field_468 = [];
    //data.field_468.push(records[x].id);




    $.ajax({
        url: "https://us-api.knack.com/v1/objects/object_9/records",
        type: 'POST',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            if (y + 1 >= records.length) {
                Knack.hideSpinner();
            }
            else {
                CopyRecordsObeByOne(y + 1, records, QuoteId, ClientId)
            }
        }
    });
}


//#copy-quote/


$("#view_465 .kn-link-1").live("click", function () {

    var view_id = "view_577";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});
$("#view_535 .kn-link-1").live("click", function () {

    var view_id = "view_578";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});
$("#view_543 .kn-link-1").live("click", function () {

    var view_id = "view_579";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});


$("#view_543 .kn-link-2").live("click", function () {

    var view_id = "view_227";

    var rcds = Knack.models["view_579"].data.models;
    for (var x = 0; x < rcds.length; x++) {
        UpdateAll(rcds[x].attributes, view_id)
    }



});


$("#view_775 .kn-link-1").live("click", function () {

    var view_id = "view_785";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});


$("#view_796 .kn-link-1").live("click", function () {

    var view_id = "view_806";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});


$("#view_555 .kn-link-1").live("click", function () {

    var view_id = "view_580";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});
$("#view_565 .kn-link-1").live("click", function () {

    var view_id = "view_581";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});
$("#view_574 .kn-link-1").live("click", function () {

    var view_id = "view_706";

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});

$("#view_611 .kn-link-1").live("click", function () {

    var view_id = "view_706";// Need to change view id

    var obj = $("#" + view_id + " table tbody").find("tr");
    UpdateRandom(0, obj);
    Knack.showSpinner();

});



function UpdateRandom(x, obj) {
    var Id = $(obj[x]).attr("id");
    var data = {};
    data.field_475 = "Updated";

    $.ajax({
        url: 'https://us-east-1-renderer-write.knack.com/v1/scenes/scene_448/views/view_971/records/' + Id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            if (x + 1 < obj.length) {
                UpdateRandom(x + 1, obj);
            }
            else {
                location.reload();
            }
        }

    });
}

function UpdateRandom_one(id) {
    var Id = id;
    var data = {};
    data.field_475 = "Updated";

    $.ajax({
        url: 'https://us-east-1-renderer-write.knack.com/v1/scenes/scene_448/views/view_971/records/' + Id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            setTimeout(function () {
                try {
                    Knack.views["view_178"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_179"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_180"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_175"].model.fetch();
                }
                catch (err) { }
                try {
                    Knack.views["view_287"].model.fetch();
                }
                catch (err) { }
            }, 1000);
        }

    });
}
var QuoteDetailsID = "";

$(document).on('knack-scene-render.scene_226', function (event, view, data) {
    QuoteDetailsID = location.href.split("/")[location.href.split("/").length - 2];
    $("#field_484").val($.trim($(".field_122").find(".kn-detail-body").text()));

});

var allFields = [];// 'field_220,field_252,field_122,field_372,field_121,field_371,field_373,field_555,field_402,field_418,field_403,field_420,field_419,field_422,field_421,field_58,field_59,field_147,field_125,field_149,field_954,field_134,field_133,field_123,field_135,field_136,field_151,field_137,field_150,field_953,field_138,field_139,field_390,field_384,field_405,field_199,field_367,field_202,field_408,field_223,field_337,field_229,field_212,field_124,field_214,field_278,field_215,field_279,field_280,field_228,field_146,field_213,field_307,field_308,field_230,field_140,field_141,field_142,field_156,field_143,field_144,field_205,field_211,field_218,field_219,field_216,field_206,field_209,field_225,field_226,field_207,field_210,field_217,field_306,field_305,field_334,field_456,field_380,field_381,field_382,field_392,field_224,field_286,field_385,field_410,field_409,field_391,field_433,field_441,field_434,field_415,field_436,field_216,field_435,field_437,field_444,field_249,field_145,field_443,field_360,field_335,field_310,field_253,field_254,field_255,field_256,field_257,field_258,field_259,field_260,field_261,field_266,field_267,field_277,field_272,field_281,field_378,field_336,field_368,field_282,field_289,field_290,field_338,field_291,field_383,field_345,field_344,field_343,field_348,field_349,field_350,field_351,field_352,field_353,field_354,field_355,field_369,field_356,field_370,field_379,field_386,field_387,field_388,field_389,field_395,field_396,field_397,field_398,field_399,field_400,field_341,field_413,field_414,field_445,field_447,field_446,field_450,field_458,field_457,field_462,field_461,field_468,field_481,field_204,field_478,field_479,field_303,field_304,field_287,field_288,field_292,field_296,field_295,field_294,field_309,field_448,field_475,field_480,field_482'.split(",");

GetAllFieldsIds();

function GetAllFieldsIds() {



    $.ajax({
        type: "GET",
        url: "https://us-east-1-builder-read.knack.com/v1/objects/object_62/records?page=1&rows_per_page=1000&_=1566204508992",
        headers: {
            'X-Knack-Application-Id': API_ID,
            "X-Knack-REST-API-Key": API_Key
        },

        success: function (res) {
            var rcds = res.records;
            for (var x = 0; x < rcds.length; x++) {
                allFields.push(rcds[x].field_889);
            }
            console.log(allFields)
        }
    });

}


$(document).on('knack-record-create.view_484', function (event, view, record) {

    Knack.showSpinner();
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + QuoteDetailsID,
        type: 'GET',

        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var data = {};

            for (var x = 0; x < allFields.length; x++) {
                try {
                    if (response[allFields[x]].toString().indexOf("span") > 0) {
                        data[allFields[x]] = [];
                        data[allFields[x]].push(response[allFields[x] + "_raw"][0].id);

                    }
                    else {
                        data[allFields[x]] = response[allFields[x]].replace(/<br \/>/g, '\n');
                    }
                }
                catch (err) {

                }
            }
            data.field_435 = response.field_435_raw;
            data.field_285 = response.field_285_raw;

            data.field_290 = response.field_290_raw;
            data.field_287 = response.field_287_raw;
            data.field_972 = response.field_972_raw;
            data.field_122 = record.field_484;

            PostGenericFileDataWithRefresh(data);

            var id = record.id;
            DeleteObject_49(id);
        }
    });

});
function DeleteObject_49(id) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_49/records/' + id,
        type: 'DELETE',

        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
        }
    });

}

var views = 'view_161,view_173,view_231,view_234,view_307,view_465,view_261,view_180,view_175,view_287,view_179,view_178,view_290,view_225,view_264,view_257,view_227,view_289,view_303,view_230,view_226,view_470,view_473,view_304,view_451,view_259,view_391,view_476,view_452,view_262,view_229,view_305,view_288,view_704,view_407,view_454,view_478,view_705,view_455,view_706'.split(',');

function PostGenericFileData(data) {


    $.ajax({
        type: "POST",
        url: "https://us-api.knack.com/v1/objects/object_9/records",
        headers: {
            'X-Knack-Application-Id': API_ID,
            "X-Knack-REST-API-Key": API_Key
        },
        data: data,
        success: function (res) {

            for (var x = 0; x < views.length; x++) {
                try {

                    Knack.views[views[x]].model.fetch();


                }
                catch (err) {

                }
            }

            var data = {};
            data.field_497 = res.field_497;

            UpdateValues(res.id, data);

        },
        error: function (e) {

            for (var x = 0; x < views.length; x++) {
                try {
                    Knack.views[views[x]].model.fetch();
                }
                catch (err) {

                }
            }

        }
    });
}
function UpdateValues(id, data) {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            for (var x = 0; x < views.length; x++) {
                try {

                    Knack.views[views[x]].model.fetch();


                }
                catch (err) {

                }
            }
        }
    });

}

function PostGenericFileDataWithRefresh(data) {


    $.ajax({
        type: "POST",
        url: "https://us-api.knack.com/v1/objects/object_9/records",
        headers: {
            'X-Knack-Application-Id': API_ID,
            "X-Knack-REST-API-Key": API_Key
        },
        data: data,
        success: function (res) {



            var data1 = {};
            data1.field_497 = data.field_497;

            $.ajax({
                url: 'https://us-api.knack.com/v1/objects/object_9/records/' + res.id,
                type: 'PUT',
                data: data1,
                headers: {
                    'X-Knack-Application-Id': API_ID, // change to your app's API info
                    'X-Knack-REST-API-Key': API_Key
                },

                success: function (response) {
                    for (var x = 0; x < views.length; x++) {
                        try {
                            // Knack.views[views[x]].model.fetch();
                            location.reload();
                        }
                        catch (err) {
                            location.reload();
                        }
                    }
                }

            });

        },
        error: function (e) {

            for (var x = 0; x < views.length; x++) {
                try {
                    location.reload();
                    //Knack.views[views[x]].model.fetch();
                }
                catch (err) {

                }
            }

        }
    });
}
$(document).on('knack-scene-render.scene_235', function (event, view, data) {
    var firUrl = $("#view_520").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain3", "add-room-curtain"));

    var firUrl1 = $("#view_529").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room3", "add-blind-room"));
});

$(document).on('knack-scene-render.scene_317', function (event, view, data) {
    var firUrl = $("#view_714").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain8", "add-room-curtain"));

    var firUrl1 = $("#view_716").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room8", "add-blind-room"));
});


$(document).on('knack-scene-render.scene_239', function (event, view, data) {
    var firUrl = $("#view_522").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain4", "add-room-curtain"));

    var firUrl1 = $("#view_537").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room4", "add-blind-room"));
});

$(document).on('knack-scene-render.scene_345', function (event, view, data) {
    var firUrl = $("#view_788").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain14", "add-room-curtain"));

    var firUrl1 = $("#view_790").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room14", "add-blind-room"));
});



$(document).on('knack-scene-render.scene_339', function (event, view, data) {
    var firUrl = $("#view_767").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain13", "add-room-curtain"));

    var firUrl1 = $("#view_769").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room13", "add-blind-room"));
});






$(document).on('knack-scene-render.scene_243', function (event, view, data) {
    var firUrl = $("#view_547").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain5", "add-room-curtain"));

    var firUrl1 = $("#view_549").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room5", "add-blind-room"));
});



$(document).on('knack-scene-render.scene_247', function (event, view, data) {
    var firUrl = $("#view_557").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain6", "add-room-curtain"));

    var firUrl1 = $("#view_559").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room6", "add-blind-room"));

});


$(document).on('knack-scene-render.scene_251', function (event, view, data) {
    var firUrl = $("#view_566").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain7", "add-room-curtain"));

    var firUrl1 = $("#view_568").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room7", "add-blind-room"));
});

$(document).on('knack-scene-render.scene_306', function (event, view, data) {

    var firUrl = $("#view_664").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain11", "add-room-curtain"));

    var firUrl1 = $("#view_664").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room11", "add-blind-room"));
});


$(document).on('knack-scene-render.scene_287', function (event, view, data) {
    var firUrl = $("#view_603").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-room-curtain9", "add-room-curtain"));

    var firUrl1 = $("#view_605").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room9", "add-blind-room"));
});


$(document).on('knack-scene-render.scene_306_123', function (event, view, data) {
    var firUrl = $("#view_664").find(".kn-link-1");

    $(firUrl[0]).attr("href", $(firUrl[0]).attr("href").replace("add-blind-room11", "add-room-curtain"));

    var firUrl1 = $("#view_666").find(".kn-link-1");
    $(firUrl1[0]).attr("href", $(firUrl1[0]).attr("href").replace("add-blind-room11", "add-blind-room"));
});




$(document).on('knack-scene-render.scene_255', function (event, view, data) {
    QuoteDetailsID = location.href.split("/")[location.href.split("/").length - 2];
    $("#field_484").val($.trim($(".field_122").find(".kn-detail-body").text()));

});


$(document).on('knack-record-create.view_526', function (event, view, record) {

    Knack.showSpinner();
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + QuoteDetailsID,
        type: 'GET',

        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var data = {};

            for (var x = 0; x < allFields.length; x++) {
                try {
                    if (response[allFields[x]].toString().indexOf("span") > 0) {
                        data[allFields[x]] = [];
                        data[allFields[x]].push(response[allFields[x] + "_raw"][0].id);

                    }
                    else {
                        data[allFields[x]] = response[allFields[x]].replace(/<br \/>/g, '\n');
                    }
                }
                catch (err) {
                }
            }

            data.field_435 = response.field_435_raw;
            data.field_285 = response.field_285_raw;

            data.field_290 = response.field_290_raw;
            data.field_287 = response.field_287_raw;

            data.field_122 = record.field_484;

            PostGenericFileData(data);
            var id = record.id;
            DeleteObject_49(id);

        }
    });

});

$(document).on('knack-view-render.view_687', function (event, view, data) {
    var cName = $(".field_164 .kn-detail-body span span").html();
    var PON = $(".field_513 .kn-detail-body span span").html();
    var pAddress = $(".field_273 .kn-detail-body span span").html();

    var html = "<table class='customTable'><tr><th colspan=2>Customer / Client Information</th></tr>";
    html += "<tr><td><b>Client Name</b></td><td>" + ((cName == undefined) ? "" : cName) + "</td></tr>";
    html += "<tr><td><b>Purchase Order Number</b></td><td>" + ((PON == undefined) ? "" : PON) + "</td></tr>";
    html += "<tr><td><b>Property Address</b></td><td>" + ((pAddress == undefined) ? "" : pAddress) + "</td></tr></table>";

    $("#view_687>section").html(html);

});

function HideShowDuplicates() {
    if ($("#show_HideAll").is(":checked")) {
        $(".needTohide").show();
    }
    else {
        $(".needTohide").hide();
    }
}
$("#show_HideAll").live("change", function () {
    HideShowDuplicates();
});

//  Check First Room / window Combination
$(document).on('knack-scene-render.scene_306', function (event, view, records) {
    ObjectIds = [];
    var OldText = "";
    var OldNameCom = "";

    var view = Knack.models["view_692"].data.models;
    for (var x = 0; x < view.length; x++) {
        var data = view[x].attributes;
        var currentText = data.field_122;
        var currentNameCom = data.field_458;
        if (currentNameCom != "")
            currentText = currentNameCom;

        if (OldText == "") {
            OldText = currentText;
            OldNameCom = currentNameCom;

            var found = 0;
            for (y = 0; y < ObjectIds.length; y++) {
                if (ObjectIds[y].id == data.id) {
                    found = 1;
                }
            }
            if (found == 0) {
                var obj = {};
                obj.id = data.id;
                obj.name = currentNameCom;
                obj.text = currentText;
                var foundText = 0;
                for (var t = 0; t < ObjectIds.length; t++) {

                    if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                        foundText = 1;
                    }
                }
                if (foundText == 0) {
                    ObjectIds.push(obj);
                }
            }
        }
        else if (currentNameCom == "" && OldText != currentText) {
            OldText = currentText;
            OldNameCom = currentNameCom;
            var found = 0;
            for (y = 0; y < ObjectIds.length; y++) {
                if (ObjectIds[y].id == data.id) {
                    found = 1;
                }
            }
            if (found == 0) {
                var obj = {};
                obj.id = data.id;
                obj.name = currentNameCom;
                obj.text = currentText;
                var foundText = 0;
                for (var t = 0; t < ObjectIds.length; t++) {

                    if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                        foundText = 1;
                    }
                }
                if (foundText == 0) {
                    ObjectIds.push(obj);
                }
            }
        }
        else if (currentNameCom != "" && currentNameCom != OldNameCom) {
            OldText = currentText;
            OldNameCom = currentNameCom;
            var found = 0;
            for (y = 0; y < ObjectIds.length; y++) {
                if (ObjectIds[y].id == data.id) {
                    found = 1;
                }
            }
            if (found == 0) {

                var obj = {};
                obj.id = data.id;
                obj.name = currentNameCom;
                obj.text = currentText;
                var foundText = 0;
                for (var t = 0; t < ObjectIds.length; t++) {

                    if (obj.text == ObjectIds[t].text || (obj.name == ObjectIds[t].name && obj.name != "")) {
                        foundText = 1;
                    }
                }
                if (foundText == 0) {
                    ObjectIds.push(obj);
                }

            }
        }

    }
    console.log(ObjectIds);

    //var view_407 = Knack.models["view_407"].data.models;
    var view_678 = Knack.models["view_678"].data.models;



    for (var x = 0; x < view_678.length; x++) {
        var data = view_678[x].attributes;
        var found = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;
            }
        }
        if (found == 0) {
            //console.log($("#view_407 tbody").find("#" + data.id));
            $("#view_678 tbody").find("#" + data.id).find(".field_507").attr("style", "background-color: #cccccc;");
            $("#view_678 tbody").find("#" + data.id).attr("class", "needTohide");

            //$("#view_678 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
        }

    }
    HideShowDuplicates();
    var view_677 = Knack.models["view_677"].data.models;



    for (var x = 0; x < view_677.length; x++) {
        var data = view_677[x].attributes;
        var found = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;
            }
        }
        if (found == 0) {
            //console.log($("#view_407 tbody").find("#" + data.id));
            $("#view_677 tbody").find("#" + data.id).find(".field_507").attr("style", "background-color: #cccccc;");
            $("#view_677 tbody").find("#" + data.id).attr("class", "needTohide");
            //$("#view_678 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
        }

    }
    HideShowDuplicates();

    var view_679 = Knack.models["view_679"].data.models;



    for (var x = 0; x < view_679.length; x++) {
        var data = view_679[x].attributes;
        var found = 0;
        for (var y = 0; y < ObjectIds.length; y++) {
            if (ObjectIds[y].id == data.id) {
                found = 1;
            }
        }
        if (found == 0) {
            //console.log($("#view_407 tbody").find("#" + data.id));
            $("#view_679 tbody").find("#" + data.id).find(".field_507").attr("style", "background-color: #cccccc;");
            $("#view_679 tbody").find("#" + data.id).attr("class", "needTohide");
            //$("#view_678 tbody").find("#" + data.id).find(".field_419").attr("style", "background-color: #cccccc;");
        }

    }
    HideShowDuplicates();
});


function numberWithCommas(x) {
    x = x.toFixed(2);
    return '$' + x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

$(document).on('knack-view-render.view_627', function (event, view, data) {
    setTimeout(function () {
        var object = Knack.models['view_627'].data.models;
        var htmlTotal = '<tr class="kn-table-totals">' + $("#view_627 tr.kn-table-totals").html() + '</tr>';
        var htmlforbody = "";
        var distinctRows = [];
        var GSTTotal = 0;
        var AmountTotal = 0;
        for (var x = 0; x < object.length; x++) {

            var found = 0;

            for (var y = 0; y < distinctRows.length; y++) {
                if ($.trim(object[x].attributes.field_458) != "") {
                    console.log(distinctRows[y].val, object[x].attributes.field_458);
                    if (distinctRows[y].val == object[x].attributes.field_458) {
                        found = 1;
                        distinctRows[y].GST += object[x].attributes.field_552_raw;
                        distinctRows[y].amount += object[x].attributes.field_551_raw + ((object[x].attributes.field_878 != "") ? object[x].attributes.field_878_raw : 0);
                        GSTTotal += object[x].attributes.field_552_raw;
                        AmountTotal += object[x].attributes.field_551_raw + ((object[x].attributes.field_878 != "") ? object[x].attributes.field_878_raw : 0);
                    }
                }
                else {
                    if (distinctRows[y].val == object[x].attributes.field_122) {
                        found = 1;
                        distinctRows[y].GST += object[x].attributes.field_552_raw;
                        distinctRows[y].amount += object[x].attributes.field_551_raw + ((object[x].attributes.field_878 != "") ? object[x].attributes.field_878_raw : 0);
                        GSTTotal += object[x].attributes.field_552_raw;
                        AmountTotal += object[x].attributes.field_551_raw + ((object[x].attributes.field_878 != "") ? object[x].attributes.field_878_raw : 0);
                    }
                }
            }
            if (found == 0) {

                var obj = {};
                obj.val = ($.trim(object[x].attributes.field_458) != "") ? $.trim(object[x].attributes.field_458) : $.trim(object[x].attributes.field_122);
                obj.GST = object[x].attributes.field_552_raw;;
                obj.amount = object[x].attributes.field_551_raw + ((object[x].attributes.field_878 != "") ? object[x].attributes.field_878_raw : 0);
                obj.desc = object[x].attributes.field_507;;
                distinctRows.push(obj);
                GSTTotal += object[x].attributes.field_552_raw;
                AmountTotal += object[x].attributes.field_551_raw + ((object[x].attributes.field_878 != "") ? object[x].attributes.field_878_raw : 0);
            }


        }

        if (AmountTotal == 0) {
            GSTTotal = 0;
        }
        for (var x = 0; x < distinctRows.length; x++) {
            htmlforbody += "<tr><td>" + distinctRows[x].val + "</td><td>" + distinctRows[x].desc + "</td><td>" + numberWithCommas(distinctRows[x].GST) + "</td><td>" + numberWithCommas(distinctRows[x].amount) + "</td></tr>";
        }
        htmlforbody += "<tr class='kn-table-totals'><td style='background-color: #eee; border-top: 1px solid #dadada;'>" +
            "</td><td style='background-color: rgb(238, 238, 238); border-top: 1px solid rgb(218, 218, 218); text-align: right;'><strong>" + "Total:</strong>" +
            "</td><td style='background-color: #eee; border-top: 1px solid #dadada;'>" + numberWithCommas(GSTTotal) +
            "</td><td style='background-color: #eee; border-top: 1px solid #dadada;'>" + numberWithCommas(AmountTotal) + "</td></tr>";

        $("#view_627 table tbody").html(htmlforbody);
    }, 1000);
    return;
    setTimeout(function () {
        var Rows = $("#view_627 table tbody").find("tr");
        var initRow = 0;
        var Text = "";
        var runningtext = "";
        for (var x = 0; x < Rows.length; x++) {
            var currentRowText = $.trim($(Rows[x]).find(".field_458").text());

            if (currentRowText == "") {
                $(Rows[x]).find(".field_458").html($.trim($(Rows[x]).find(".field_122").text()));
                currentRowText = $.trim($(Rows[x]).find(".field_122").text());

            }



            var CurrentRowAmount = parseFloat($.trim($(Rows[x]).find(".field_551").text()).replace("$", "").replace(/,/g, ""));
            var currentGSTamount = parseFloat($.trim($(Rows[x]).find(".field_552").text()).replace("$", "").replace(/,/g, ""));

            if (currentRowText != Text) {
                initRow = x;
                Text = currentRowText;
            }

            if (x != initRow) {

                var amt = parseFloat($.trim($(Rows[initRow]).find(".field_551").text()).replace("$", "").replace(/,/g, ""));
                var gst = parseFloat($.trim($(Rows[initRow]).find(".field_552").text()).replace("$", "").replace(/,/g, ""));

                var amtToDisplay = (amt + CurrentRowAmount).toLocaleString('en');
                var gsttoDisplay = (gst + currentGSTamount).toLocaleString('en');

                var decimals = ".00";
                if (amtToDisplay.split('.').length > 1) {
                    if (amtToDisplay.split('.')[1].length == 1)
                        decimals = "0";
                    else
                        decimals = "";
                }
                var decimalsGst = ".00";
                if (gsttoDisplay.split('.').length > 1) {
                    if (gsttoDisplay.split('.')[1].length == 1)
                        decimalsGst = "0";
                    else
                        decimalsGst = "";
                }

                $(Rows[initRow]).find(".field_551").text("$" + (amt + CurrentRowAmount).toLocaleString('en') + decimals);
                $(Rows[initRow]).find(".field_552").text("$" + (gst + currentGSTamount).toLocaleString('en') + decimalsGst);

                $(Rows[x]).css("display", "none");

            }
            if (x == Rows.length - 1) {
                $($(Rows[x]).find("td")[4]).hide();
            }

        }
    }, 1000);
});





$(document).on('knack-view-render.view_704 , knack-view-render.view_700', function (event, view, data) {

    $("#view_704 tbody .field_554").html($(".field_546 .kn-detail-body").html());
    $("#view_704 tbody .field_554").attr("style", "cursor: pointer;");
});

$("#view_704 tbody .field_554").live("click", function () {


    var objs = $("#view_700 .kn-details-link .kn-link-page");
    var href = $(objs[0]).attr("href");
    location.href = href;

    //$("#view_700 .kn-details-link .kn-link-page").trigger("click");
});


$(document).on('knack-view-render.view_705 , knack-view-render.view_700', function (event, view, data) {

    $("#view_705 tbody .field_555").html($(".field_942 .kn-detail-body").html());
    $("#view_705 tbody .field_555").attr("style", "cursor: pointer;");
});

$("#view_705 tbody .field_555").live("click", function () {

    var objs = $("#view_700 .kn-details-link .kn-link-page");
    var href = $(objs[1]).attr("href");
    location.href = href;

    //$("#view_700 .kn-details-link .kn-link-page").trigger("click");
});


$(document).on('knack-view-render.view_719', function (event, view, data) {
    $("#view_719-field_121").val('Deposit');
});


$("#view_289_celleditor-field_349").live("click", function () {
    var objects = $("#view_289_celleditor-field_349").find("option");
    for (var x = 1; x < objects.length; x++) {
        if ($(objects[x]).val() == "40mm with Insert" || $(objects[x]).val() == "Low Profile")
            $(objects[x]).show();
        else
            $(objects[x]).hide();
    }

});



$("#view_802_celleditor-field_349").live("click", function () {
    var objects = $("#view_802_celleditor-field_349").find("option");
    for (var x = 1; x < objects.length; x++) {
        if ($(objects[x]).val() != "40mm with Insert" && $(objects[x]).val() != "Low Profile")
            $(objects[x]).show();
        else
            $(objects[x]).hide();
    }

});



$(document).on('knack-cell-update.view_882', function (event, view, record) {
    // Do something after the inline edit
    Knack.views["view_407"].model.fetch();
    Knack.views["view_454"].model.fetch();
    Knack.views["view_808"].model.fetch();
    Knack.views["view_809"].model.fetch();
    Knack.views["view_478"].model.fetch();
    Knack.views["view_455"].model.fetch();
    Knack.views["view_705"].model.fetch();
    Knack.views["view_706"].model.fetch();

});



$(document).on('knack-view-render.view_180', function (event, view, data) {
    var dt = Knack.views["view_180"].model.data.models;
    var total = 0.00;
    for (var x = 0; x < dt.length; x++) {

        if (dt[x].attributes.field_450 == "YES" || dt[x].attributes.field_450 == "")
            total += dt[x].attributes.field_294_raw;
    }
    setTimeout(function () {
        // var footerTds= $("#view_180 .kn-table-totals").find("td");

        //$(footerTds[20]).html("<strong>$"+total.toFixed(2)+"</strong>")
    }, 100);
});



var RoomDescription = "";
var updatedValue = "";
$(".kn-table tbody td").live("click", function () {
    RoomDescription = "";
    updatedValue = "";
})

$("#view_407 tbody .field_419").live("click", function () {

    setTimeout(function () {
        RoomDescription = $.trim($("#field_419").val());
        updatedValue = $.trim($("#field_419").val());

    }, 1000);
});



$("#field_419").live("change", function () {
    updatedValue = $.trim($("#field_419").val());
})

$(document).on('knack-cell-update.view_407', function (event, view, record) {
    // Do something after the inline edit

    if (updatedValue != undefined) {
        if (RoomDescription != updatedValue) {
            if (1 == 1) {
                //confirm('would you like to update same text in invoice description')) {
                var id = record.id;
                var data = {};
                data.field_507 = updatedValue;

                $.ajax({
                    url: 'https://us-api.knack.com/v1/objects/object_9/records/' + id,
                    type: 'PUT',
                    data: data,
                    headers: {
                        'X-Knack-Application-Id': API_ID, // change to your app's API info
                        'X-Knack-REST-API-Key': API_Key
                    },

                    success: function (response) {
                    }

                });
            }
        }
    }

});


var RoomDescription = "";
var updatedValue = "";
$("#view_407 tbody .field_419 , #view_808 tbody .field_419  , #view_809 tbody .field_419 , #view_478 tbody .field_419 , #view_455 tbody .field_419 , #view_455 tbody .field_419 , #view_705 tbody .field_419 , #view_706 tbody .field_419").live("click", function () {
    setTimeout(function () {
        RoomDescription = $.trim($("#field_419").val());
        updatedValue = $.trim($("#field_419").val());

    }, 1000);
});

$("#field_419").live("change", function () {
    updatedValue = $.trim($("#field_419").val());
})

$(document).on('knack-cell-update.view_407 , knack-cell-update.view_808 , knack-cell-update.view_809 , knack-cell-update.view_478 ,  knack-cell-update.view_454 , knack-cell-update.view_455 , knack-cell-update.view_705 , knack-cell-update.view_706', function (event, view, record) {
    // Do something after the inline edit

    if (updatedValue != undefined) {
        if (RoomDescription != updatedValue) {
            if (1 == 1) {
                var id = record.id;
                var data = {};
                data.field_507 = updatedValue;

                $.ajax({
                    url: 'https://us-api.knack.com/v1/objects/object_9/records/' + id,
                    type: 'PUT',
                    data: data,
                    headers: {
                        'X-Knack-Application-Id': API_ID, // change to your app's API info
                        'X-Knack-REST-API-Key': API_Key
                    },

                    success: function (response) {
                    }

                });
            }
        }
    }
});




/////***** Update 
var Knack_View_id_scene_255 = "kn-scene_432";


var Knack_field_id_scene_255 = "field_895";
var Knack_Object_id_scene_255 = "object_9";

var Checkbox_showBefore_fieldId_scene_255 = "field_896";


var colwidth_scene_255 = "20px";
var Value_TobeUpdated_scene_255 = "Yes";
var ConfirmPrompt_scene_255 = "Yes"; // If user want to confirm first before update then Yes else No;
var ConfirmPromptText_scene_255 = "Are you sure you want to ordered";
var afterUpdateText_scene_255 = "Update successful.";
var NoRecordSelectedText_scene_255 = "Please select at least one record.";

var headerText_scene_255 = "";
var Start_scene_255 = 0;
var end_scene_255;

function ShowCheckBoxex() {

    setTimeout(function () {
        if ($(".chkUpdate_scene_255").is(":visible") == false) {
            var object_header = $("#" + Knack_View_id_scene_255 + " table thead").find("tr");
            var object_Body = $("#" + Knack_View_id_scene_255 + " table tbody").find("tr");
            var txt = "<input type='checkbox' class='chkUpdateALL_scene_255'/>" + headerText_scene_255;
            $(object_header[0]).find("th." + Checkbox_showBefore_fieldId_scene_255).before('<th class="field_896_1"><span class="table-fixed-label"> Check <br>to<br> order  </span></th>');

            for (var x = 0; x < object_Body.length; x++) {
                $(object_Body[x]).find("th." + Checkbox_showBefore_fieldId_scene_255).before("<th style='width:" + colwidth_scene_255 + "'>" + txt + "</th>");

                $(object_Body[x]).find("td." + Checkbox_showBefore_fieldId_scene_255).before("<td><input type='checkbox' class='chkUpdate_scene_255'/></td>");
            }
            var div = $("#view_929 .table-keyword-search");
            $(div).after('<a href="javascript:void(0)" id="btnDeleteSelected_scene_255" style="padding: 0 10px; line-height: 1.8em;" class="small kn-button gray">Order Selected</a><br/><br/>');
        }
    }, 10);

}

var ClientNames = "";

var names = [];
var RoomQuoteIds = [];

$("#btnDeleteSelected_scene_255").live("click", function () {
    ClientNames = "";
    names = [];
    RoomQuoteIds = [];
    var Objects = $("#" + Knack_View_id_scene_255 + " table tbody").find("tr").find(".chkUpdate_scene_255:checked");
    end = Objects.length;
    for (var x = 0; x < Objects.length; x++) {
        var found = 0;
        RoomQuoteIds.push($(Objects[x]).closest("tr").attr("id"));

        var tr = $(Objects[x]).closest("tr");
        var cnameTd = $(tr).find(".field_252")
        var cName = $.trim($(cnameTd).text());
        var cFNAme = cName.split(' ')[0];

        for (var z = 0; z < names.length; z++) {
            if (cFNAme == names[z])
                found = 1;
        }
        if (found == 0) {
            ClientNames += ((ClientNames == "") ? "" : "/") + cFNAme;
            names.push(cFNAme);
        }
    }
    ClientNames += "-";


    if (end == 0) {
        alert(NoRecordSelectedText_scene_255);
        return false;
    }
    if (ConfirmPrompt_scene_255 == "Yes") {
        //  if (confirm(ConfirmPromptText_scene_255) == false)
        //    return false;
    }
    Start = 0;
    Knack.showSpinner();
    location.href = '#add-ss-updateorder';

    //UpdateCellValue_scene_255(Objects, 0);

});


$(document).on('knack-record-create.view_933', function (event, view, record) {
    Knack.showSpinner();
    var rcdId = record.id;
    var urlToUpdate = 'https://us-east-1-renderer-write.knack.com/v1/scenes/scene_438/views/view_936/records/' + rcdId;
    var data = {};
    data.field_901 = [];

    for (var x = 0; x < RoomQuoteIds.length; x++) {
        data.field_901.push(RoomQuoteIds[x]);
    }

    $.ajax({
        url: urlToUpdate,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID,
            'X-Knack-REST-API-Key': API_Key
        },
        success: function (response) {
            //location.href='#curtain-fabric-orders/not-ordered/';
            var query = "";
            if (oldurl.split('?').length > 1)
                query = oldurl.split('?')[1];
            location.href = '#ordered/?' + query.replace("view_929", "view_930").replace("view_929", "view_930");

            // $("#view_921 .kn-link-4").attr("href",'#ordered/?'+query.replace(key,"view_930").replace(key,"view_930"));
        }
    });


});


$(document).on('knack-view-render.view_933', function (event, view) {

    //$("#field_902").val(ClientNames);
});

$(document).on('knack-view-render.view_929', function (event, view) {
    oldurl = location.href;
    ShowCheckBoxex();
});

var oldurl = "";

$(document).on('knack-view-render.view_922 , knack-view-render.view_928 , knack-view-render.view_929 , knack-view-render.view_930 , knack-view-render.view_931 , knack-view-render.view_932', function (event, view) {

    setTimeout(function () {
        var key = view.key;

        var query = "";
        if (location.href.split('?').length > 1)
            query = location.href.split('?')[1];

        $("#view_921 .kn-link-1").attr("href", '#all2/?' + query.replace(key, "view_922").replace(key, "view_922"));
        $("#view_921 .kn-link-2").attr("href", '#approved2/?' + query.replace(key, "view_928").replace(key, "view_928"));
        $("#view_921 .kn-link-3").attr("href", '#not-ordered/?' + query.replace(key, "view_929").replace(key, "view_929"));
        $("#view_921 .kn-link-4").attr("href", '#ordered/?' + query.replace(key, "view_930").replace(key, "view_930"));
        $("#view_921 .kn-link-5").attr("href", '#in-stock/?' + query.replace(key, "view_931").replace(key, "view_931"));
        $("#view_921 .kn-link-6").attr("href", '#delivered/?' + query.replace(key, "view_932").replace(key, "view_932"));
    }, 100);

});


$("#field_1 , #field_122 , #field_273 , #field_484").live("keyup", function () {
    $(this).val($(this).val().toUpperCase());
});




$(document).on('knack-scene-render.scene_190', function (event, view, data) {

    var height = $("#view_416 .kn-detail-body span span span").height();


    //$("#view_416").attr("style","height:"+height+"px; min-height"+height+"px;" );
    //$("#view_416 .field_942").attr("style","height:"+height+"px; min-height"+height+"px;" );
    //$("#view_416 .kn-detail-body").attr("style","overflow: unset !important;");
});


// Prent_API_ID is set in the Knack JavaScript box (kept out of GitHub).
// Parent_API_Key is set in the Knack JavaScript box (kept out of GitHub).

$(document).on('knack-record-create.view_171 , knack-record-create.view_7', function (event, view, record) {

    var ClientData1 = {};
    ClientData1.field_1 = record.field_1;
    ClientData1.field_5 = record.field_5;
    ClientData1.field_6 = record.field_6;
    ClientData1.field_8 = record.field_8;
    ClientData1.field_7 = {};
    try {
        ClientData1.field_7.country = record.field_7_raw.country;
        ClientData1.field_7.zip = record.field_7_raw.zip;
        ClientData1.field_7.state = record.field_7_raw.state;
        ClientData1.field_7.city = record.field_7_raw.city;
        ClientData1.field_7.street2 = record.field_7_raw.street2;
        ClientData1.field_7.street = record.field_7_raw.street;
    }
    catch (err) { }
    ClientData1.field_3 = {};

    try {

        ClientData1.field_3.email = record.field_3_raw.email
    }
    catch (err) { }


    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_1/records',
        type: 'POST',
        data: ClientData1,
        headers: {
            'X-Knack-Application-Id': Prent_API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': Parent_API_Key
        },

        success: function (response) {

            var data = {};
            data.field_959 = response.field_961;
            $.ajax({
                url: 'https://us-api.knack.com/v1/objects/object_1/records/' + record.id,
                type: 'PUT',
                data: data,
                headers: {
                    'X-Knack-Application-Id': API_ID, // change to your app's view_390API info
                    'X-Knack-REST-API-Key': API_Key
                },

                success: function (response1) {

                }
            });
        }
    });
});

$(document).on('knack-scene-render.scene_235', function (event, scene) {
    $("#view_180 .kn-table-wrapper").scroll(function () {
        //h = $(window).height();
        // w=$(window).width();
        //pos= $(window).position();
        var height = $("#view_180 .kn-table-wrapper").scrollTop();
        $("#view_180 .kn-table-wrapper table thead").attr("style", 'opacity: 1;transform: translate(0px, ' + height + 'px);');
    });
    $("#view_175 .kn-table-wrapper").scroll(function () {
        //h = $(window).height();
        // w=$(window).width();
        //pos= $(window).position();
        var height = $("#view_175 .kn-table-wrapper").scrollTop();
        $("#view_175 .kn-table-wrapper table thead").attr("style", 'opacity: 1;transform: translate(0px, ' + height + 'px);');
    });
});

$(document).on('knack-scene-render.scene_439', function (event, scene) {
    $("#view_937 .kn-table-wrapper").scroll(function () {
        //h = $(window).height();
        // w=$(window).width();
        //pos= $(window).position();
        var height = $("#view_937 .kn-table-wrapper").scrollTop();
        $("#view_937 .kn-table-wrapper table thead").attr("style", 'opacity: 1;transform: translate(0px, ' + height + 'px);');
    });

    $("#view_989 .kn-table-wrapper").scroll(function () {
        //h = $(window).height();
        // w=$(window).width();
        //pos= $(window).position();
        var height = $("#view_989 .kn-table-wrapper").scrollTop();
        $("#view_989 .kn-table-wrapper table thead").attr("style", 'opacity: 1;transform: translate(0px, ' + height + 'px);');
    });

});

$(document).on('knack-scene-render.scene_439', function (event, scene) {
    $("#view_991 .kn-table-wrapper").scroll(function () {
        //h = $(window).height();
        // w=$(window).width();
        //pos= $(window).position();
        var height = $("#view_991 .kn-table-wrapper").scrollTop();
        $("#view_991 .kn-table-wrapper table thead").attr("style", 'opacity: 1;transform: translate(0px, ' + height + 'px);');
    });


    $("#view_990 .kn-table-wrapper").scroll(function () {
        //h = $(window).height();
        // w=$(window).width();
        //pos= $(window).position();
        var height = $("#view_990 .kn-table-wrapper").scrollTop();
        $("#view_990 .kn-table-wrapper table thead").attr("style", 'opacity: 1;transform: translate(0px, ' + height + 'px);');
    });

});


// Child_APP_ID is set in the Knack JavaScript box (kept out of GitHub).
// Child_API_Key is set in the Knack JavaScript box (kept out of GitHub).

$("#view_981 .kn-link-1").live("click", function () {
    Knack.showSpinner();
    //$(this).attr("class", "kn-button is-primary is-loading");

    var Cleintdata = Knack.models["view_980"].attributes;

    var clintUnique = Cleintdata.field_959;

    var rcdUrl = 'https://us-api.knack.com/v1/objects/object_1/records?page=1&rows_per_page=25&filters=%7B%22match%22%3A%22and%22%2C%22rules%22%3A%5B%7B%22field%22%3A%22field_959%22%2C%22operator%22%3A%22is%22%2C%22value%22%3A%22' + clintUnique + '%22%2C%22field_name%22%3A%22Unique%22%7D%5D%7D&_=1578805502785';


    var rcdid = 0;

    $.ajax({
        url: rcdUrl,
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': Child_APP_ID, // change to your app's API info
            'X-Knack-REST-API-Key': Child_API_Key
        },
        success: function (response) {
            console.log(response);
            var rcds = response.records;
            if (rcds.length > 0) {
                clientid = rcds[0].id;
                insertQuote();
            }
            else {

                var Cleintdata = Knack.models["view_980"].attributes;

                var ClientData1 = {};
                ClientData1.field_1 = Cleintdata.field_1;
                ClientData1.field_5 = Cleintdata.field_5;
                ClientData1.field_6 = Cleintdata.field_6;
                ClientData1.field_8 = Cleintdata.field_8;
                ClientData1.field_7 = {};
                try {
                    ClientData1.field_7.country = Cleintdata.field_7_raw.country;
                    ClientData1.field_7.zip = Cleintdata.field_7_raw.zip;
                    ClientData1.field_7.state = Cleintdata.field_7_raw.state;
                    ClientData1.field_7.city = Cleintdata.field_7_raw.city;
                    ClientData1.field_7.street2 = Cleintdata.field_7_raw.street2;
                    ClientData1.field_7.street = Cleintdata.field_7_raw.street;
                }
                catch (err) { }
                ClientData1.field_3 = {};


                try {

                    ClientData1.field_3.email = Cleintdata.field_3_raw.email
                }
                catch (err) { }
                ClientData1.field_959 = Cleintdata.field_959;


                $.ajax({
                    url: 'https://us-api.knack.com/v1/objects/object_1/records',
                    type: 'POST',
                    data: ClientData1,
                    headers: {
                        'X-Knack-Application-Id': Child_APP_ID, // change to your app's API info
                        'X-Knack-REST-API-Key': Child_API_Key
                    },
                    success: function (record) {
                        clientid = record.id;
                        insertQuote()
                    }
                });

            }
        }
    });

    return false;
});


var Measureid = "";
var clientid = "";
function insertQuote() {

    // Insert Quote fields here for Transfer to Past Quotes
    var QuoteData = Knack.models["view_982"].attributes;

    var data = {};
    data.field_960 = QuoteData.field_960;
    data.field_162 = {};
    data.field_162.date = QuoteData.field_162_raw.date_formatted;
    data.field_164 = [];
    data.field_164.push(clientid);
    data.field_463 = QuoteData.field_463
    data.field_171 = {};
    data.field_171.date = QuoteData.field_171_raw.date_formatted;

    data.field_175 = "Active";
    data.field_273 = QuoteData.field_273;
    data.field_404 = QuoteData.field_404;
    data.field_472 = QuoteData.field_472;
    data.field_474 = QuoteData.field_474;
    data.field_504 = QuoteData.field_504;
    data.field_546 = QuoteData.field_546;
    data.field_942 = QuoteData.field_942;
    data.field_231 = QuoteData.field_231;
    data.field_163 = QuoteData.field_163;


    data.field_394 = QuoteData.field_394;
    data.field_455 = QuoteData.field_455;
    data.field_512 = QuoteData.field_512;
    data.field_513 = QuoteData.field_513;
    data.field_514 = QuoteData.field_514;
    data.field_936 = QuoteData.field_936;


    // alert('PostingQuote');

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_27/records',
        type: 'POST',
        data: data,
        headers: {
            'X-Knack-Application-Id': Child_APP_ID, // change to your app's API info
            'X-Knack-REST-API-Key': Child_API_Key
        },
        success: function (record) {
            Measureid = record.id;
            updateCurrentStatus();
            GetAllRoomMeasure();
        }
    });



}


function updateCurrentStatus() {
    var QuoteData = Knack.models["view_982"].attributes;
    var data = {};
    data.field_175 = "Transfered";

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_27/records/' + QuoteData.id,
        type: 'PUT',
        data: data,
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },
        success: function (record) {

        }
    });
}


var roomMeasureTransfer_field = '';

var RoomQuotes = [];


var allMeasureData = [];
var varishadeRngSourceIds = ["5df9ab3b7787860907e1bd68", "5df9ab3b7787860907e1bd66", "5df9ab3b7787860907e1bd64", "5df9ab3b7787860907e1bd62"];
var varishadeRngDestinationIds = ["5ce6339ac3f5ce0008e97b87", "5ce633a2b75c610007543565", "5ce633a91745f10006821cee", "5ce633afe7e7fc000694e4bf"];

function getVeriShadeFabric(id) {
    for (var x = 0; x < varishadeRngSourceIds.length; x++) {
        if (id == varishadeRngSourceIds[x]) {
            return varishadeRngDestinationIds[x];
            break;
        }
    }
}

var varishadeSourceColor = ["5df9ab3b7787860907e1bd54", "5df9ab3b7787860907e1bd5a", "5df9ab3b7787860907e1bd4c",
    "5df9ab3b7787860907e1bd56", "5df9ab3b7787860907e1bd4e", "5df9ab3b7787860907e1bd5c", "5df9ab3b7787860907e1bd4a",
    "5df9ab3b7787860907e1bd48", "5df9ab3b7787860907e1bd50", "5df9ab3b7787860907e1bd58", "5df9ab3b7787860907e1bd52",
    "5df9ab3b7787860907e1bd5e", "5df9ab3b7787860907e1bd60"];


var varishadeDestinationColor = ["5ce63248ae20d300076f4087", "5ce6321007e810000aa8a700", "5ce632782fed720006d7da01", "5ce63237c3f5ce0008e97b0c",
    "5ce6326ee36b730009499609", "5ce63209132f970007eeb0a9", "5ce6328607e810000aa8a71d", "5ce7791be98f2f00065b69f1",
    "5ce6326607e810000aa8a716", "5ce6322ed4198c00067b0391", "5ce6325d619fc300065d39a8", "5ce6320428f88800065573ef", "5ce631fbe36b7300094995ea"];


function getVeriShadeColor(id) {
    for (var x = 0; x < varishadeSourceColor.length; x++) {
        if (id == varishadeSourceColor[x]) {
            return varishadeDestinationColor[x];
            break;
        }
    }
}

function GetAllRoomMeasure() {
    allMeasureData = [];

    var QuoteData = Knack.models["view_982"].attributes;
    var url = 'https://us-east-1-builder-read.knack.com/v1/objects/object_9/records?page=1&rows_per_page=1000&filters=%7B%22match%22%3A%22and%22%2C%22rules%22%3A%5B%7B%22field%22%3A%22field_220%22%2C%22operator%22%3A%22is%22%2C%22value%22%3A%22' + QuoteData.id + '%22%2C%22val_label%22%3A%22201900957%22%2C%22field_name%22%3A%22Measure+Number%22%7D%5D%7D&sort_field=field_406&sort_order=asc&_=1579073689710';
    $.ajax({
        url: url,
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },
        success: function (response) {
            RoomQuotes = response.records;


            for (var y = 0; y < RoomQuotes.length; y++) {
                var data = {};

                for (var x = 0; x < allFields1.length; x++) {
                    try {
                        if (allFields1[x] == "field_646") {

                            data.field_646 = [];
                            data.field_646.push(getVeriShadeFabric(RoomQuotes[y].field_646_raw[0].id));

                            // = RoomQuotes[y].field_287_raw.replace(/<br \/>/g, '\n');
                        }

                        else if (allFields1[x] == "field_645") {
                            data.field_645 = [];

                            data.field_645.push(getVeriShadeColor(RoomQuotes[y].field_645_raw[0].id));
                            //data.field_287 = RoomQuotes[y].field_287_raw.replace(/<br \/>/g, '\n');
                        }
                        else if (RoomQuotes[y][allFields1[x]].toString().indexOf("span") > 0) {
                            data[allFields_destination1[x]] = [];
                            data[allFields_destination1[x]].push(RoomQuotes[y][allFields1[x] + "_raw"][0].id);

                        }
                        else if (allFields1[x] == "field_290" || allFields1[x] == "") {
                            data.field_290 = RoomQuotes[y].field_290_raw.replace(/<br \/>/g, '\n');
                        }
                        else if (allFields1[x] == "field_287") {
                            data.field_287 = RoomQuotes[y].field_287_raw.replace(/<br \/>/g, '\n');
                        }


                        else {
                            var val = (RoomQuotes[y][allFields1[x]]);
                            if (val != undefined && val != "") {
                                try {
                                    data[allFields_destination1[x]] = val.replace(/<br \/>/g, '\n');
                                }
                                catch (err) {
                                    data[allFields_destination1[x]] = val;
                                }
                            }
                        }
                    }
                    catch (err) { }
                }

                data.field_199 = RoomQuotes[y].field_199_raw;
                data.field_367 = RoomQuotes[y].field_367_raw;
                data.field_205 = RoomQuotes[y].field_205_raw;
                data.field_249 = RoomQuotes[y].field_249_raw;
                data.field_360 = RoomQuotes[y].field_360_raw;
                data.field_220 = [];
                data.field_220.push(Measureid);
                data.field_252 = [];
                data.field_252.push(clientid);

                data.field_206 = [];
                data.field_206.push(UpdateValuesSowingLabour(RoomQuotes[y].field_974));
                data.field_207 = [];
                data.field_207.push(updateInstallLabour(RoomQuotes[y].field_975));


                allMeasureData.push(data);


            }
            console.log(allMeasureData, 'withoutprocess');
            transferRoomQuoteOnebyOne(0);
        }
    });

}


function transferRoomQuoteOnebyOne(l) {



    if (l < allMeasureData.length) {

        LoadOnebyOne(l);
    }
    else {
        //location.href = '#measure2/all';
        Knack.hideSpinner();
        location.href = '#transfer-quotes/';
    }
}


function LoadOnebyOne(l) {

    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records',
        type: 'POST',
        data: allMeasureData[l],
        headers: {
            'X-Knack-Application-Id': Child_APP_ID, // change to your app's API info
            'X-Knack-REST-API-Key': Child_API_Key
        },
        success: function (response) {
            transferRoomQuoteOnebyOne(l + 1);
        }
    });
}



$("#view_951-field_121").live("change", function () {
    var val = $(this).val();

    if (val == "Blind") {
        $(".blind").closest(".kn-form-group-3").show();
        $(".curtain").closest(".kn-form-group-3").hide();
        $(".shutters").closest(".kn-form-group-3").hide();
        $("#view_951-field_145").trigger("change");
    }
    else if (val == "Curtain") {
        $(".blind").closest(".kn-form-group-3").hide();
        $(".shutters").closest(".kn-form-group-3").hide();
        $(".curtain").closest(".kn-form-group-3").show();
    }
    else if (val == "Shutter") {
        $(".blind").closest(".kn-form-group-3").hide();
        $(".shutters").closest(".kn-form-group-3").show();
        $(".curtain").closest(".kn-form-group-3").hide();
    }

});

$("#view_951-field_145").live("change", function () {
    var val = $(this).val();

    if (val == "Rollers" || val == "Double Rollers" || val == "Linked Rollers 2" || val == "Linked Rollers 3"
        || val == "Linked Rollers 4" || val == "DBL ROLL LNK 2" || val == "DBL ROLL LNK 3" || val == "DBL ROLL LNK 4") {
        $(".roller").closest(".is-one-third").show();
        $(".verticals").closest(".is-one-third").hide();
        $(".venetians").closest(".is-one-third").hide();
        $(".panel").closest(".is-one-third").hide();
        $(".veri").closest(".is-one-third").hide();

    }
    else if (val == "Verticals" || val == "Vertical Blades" || val == "Vertical Track") {
        $(".roller").closest(".is-one-third").hide();
        $(".verticals").closest(".is-one-third").show();
        $(".venetians").closest(".is-one-third").hide();
        $(".panel").closest(".is-one-third").hide();
        $(".veri").closest(".is-one-third").hide();
    }
    else if (val == "Venetians" || val == "Aluminium venetians" || val == "Fauxwood venetians") {
        $(".roller").closest(".is-one-third").hide();
        $(".verticals").closest(".is-one-third").hide();
        $(".venetians").closest(".is-one-third").show();
        $(".panel").closest(".is-one-third").hide();
        $(".veri").closest(".is-one-third").hide();
    }
    else if (val == "Panel glides") {
        $(".roller").closest(".is-one-third").hide();
        $(".verticals").closest(".is-one-third").hide();
        $(".venetians").closest(".is-one-third").hide();
        $(".panel").closest(".is-one-third").show();
        $(".veri").closest(".is-one-third").hide();
    }
    else if (val == "Veri Shades") {
        $(".roller").closest(".is-one-third").hide();
        $(".verticals").closest(".is-one-third").hide();
        $(".venetians").closest(".is-one-third").hide();
        $(".panel").closest(".is-one-third").hide();
        $(".veri").closest(".is-one-third").show();
    }


});

var roomMeasureTransfer_field_destination = "";

function getAllroomMeasureTransfer_field() {
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_65/records?page=1&rows_per_page=1000',
        type: 'GET',
        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {
            var rcds = response.records;
            for (var x = 0; x < rcds.length; x++) {
                roomMeasureTransfer_field += "," + rcds[x].field_963;
                roomMeasureTransfer_field_destination += "," + rcds[x].field_964;
            }
        }
    });

}




$(document).on('knack-scene-render.scene_450', function (event, view, data) {
    QuoteDetailsID = location.href.split("/")[location.href.split("/").length - 2];
    $("#field_484").val($.trim($("#view_963 .field_122").find(".kn-detail-body").text()));

});



$("#field_1 , #field_122 , #field_273 , #field_484").live("keyup", function () {
    $(this).val($(this).val().toUpperCase());
});







$(document).on('knack-record-create.view_965', function (event, view, record) {

    Knack.showSpinner();
    $.ajax({
        url: 'https://us-api.knack.com/v1/objects/object_9/records/' + QuoteDetailsID,
        type: 'GET',

        headers: {
            'X-Knack-Application-Id': API_ID, // change to your app's API info
            'X-Knack-REST-API-Key': API_Key
        },

        success: function (response) {

            var data = {};
            console.log(allFields);
            for (var x = 0; x < allFields.length; x++) {
                try {
                    if (response[allFields[x]].toString().indexOf("span") > 0) {
                        data[allFields[x]] = [];
                        data[allFields[x]].push(response[allFields[x] + "_raw"][0].id);

                    }
                    else {
                        if (allFields[x] == "field_953" || allFields[x] == "field_954") {
                            data[allFields[x] + "_raw"] = response[allFields[x]];
                            data[allFields[x]] = response[allFields[x]];//.replace(/<br \/>/g, '\n');
                        }
                        else {
                            data[allFields[x]] = response[allFields[x]].replace(/<br \/>/g, '\n');
                        }
                    }
                }
                catch (err) {
                }
            }

            data.field_435 = response.field_435_raw;
            data.field_285 = response.field_285_raw;

            data.field_290 = response.field_290_raw;
            data.field_287 = response.field_287_raw;

            data.field_122 = record.field_484;

            data.field_220 = [];
            data.field_220.push(response.field_220_raw[0].id);


            PostGenericFileData(data);

        }
    });

});


$("#view_967 .kn-link-1").live("click", function () {
    $("#view_951").toggle();
});


$(document).on('knack-view-render.view_951', function (event, view, data) {
    setTimeout(function () {
        $("#view_951").toggle();
    }, 10);
});


function UpdateValuesSowingLabour(sl) {
    if (sl == "Double Pinch Pleat")
        return "5a7014285bcca358aa735554"

    else if (sl == "Eyelet Heading")
        return "5a7014697fa8a51ccbf65afa"

    else if (sl == "Lining Tape")
        return "5d0c6680459af4000d77944d"

    else if (sl == "Pencil Pleat")
        return "5a2f7ab087baf45d1ff1921a"

    else if (sl == "Reverse Pleat")
        return "5a2f7a94ccc85a5b225b73eb"

    else if (sl == "Ripplefold")
        return "5a7015555aab5458afdebbe4"

    else if (sl == "Rod Pocket")
        return "5a701505570ff959e285d09c"

    else if (sl == "Standard Tape")
        return "5a701409bde78043987888e2"

    else if (sl == "Tab Top")
        return "5a7014931fca2b054636628a"

    else if (sl == "Tripple Pinch Pleat")
        return "5a701445ed6d2e4394293179"


}



function updateInstallLabour(l) {
    if (l == "Curtain Hanging")
        return "5b4fe993506ec6066fe509c6"

    else if (l == "None")
        return "5a6705846c33185e62eaf4f3"

    else if (l == "Single Track")
        return "5a2f7bcc13e5a45db79e9b8f"

    else if (l == "Double Track")
        return "5a2f7bb413e5a45db79e9b81"

    else if (l == "Tripple Track")
        return "5a2f7ba08d7f3b3b66d0bf50"

    else
        return "5a6705846c33185e62eaf4f3"
}


var allFields_destination1 = [];
var allFields1 = [];// 'field_220,field_252,field_122,field_372,field_121,field_371,field_373,field_555,field_402,field_418,field_403,field_420,field_419,field_422,field_421,field_58,field_59,field_147,field_125,field_149,field_954,field_134,field_133,field_123,field_135,field_136,field_151,field_137,field_150,field_953,field_138,field_139,field_390,field_384,field_405,field_199,field_367,field_202,field_408,field_223,field_337,field_229,field_212,field_124,field_214,field_278,field_215,field_279,field_280,field_228,field_146,field_213,field_307,field_308,field_230,field_140,field_141,field_142,field_156,field_143,field_144,field_205,field_211,field_218,field_219,field_216,field_206,field_209,field_225,field_226,field_207,field_210,field_217,field_306,field_305,field_334,field_456,field_380,field_381,field_382,field_392,field_224,field_286,field_385,field_410,field_409,field_391,field_433,field_441,field_434,field_415,field_436,field_432,field_435,field_437,field_444,field_249,field_145,field_443,field_360,field_335,field_310,field_253,field_254,field_255,field_256,field_257,field_258,field_259,field_260,field_261,field_266,field_267,field_277,field_272,field_281,field_378,field_336,field_368,field_282,field_289,field_290,field_338,field_291,field_383,field_345,field_344,field_343,field_348,field_349,field_350,field_351,field_352,field_353,field_354,field_355,field_369,field_356,field_370,field_379,field_386,field_387,field_388,field_389,field_395,field_396,field_397,field_398,field_399,field_400,field_341,field_413,field_414,field_445,field_447,field_446,field_450,field_458,field_457,field_462,field_461,field_468,field_481,field_204,field_478,field_479,field_303,field_304,field_287,field_288,field_292,field_296,field_295,field_294,field_309,field_448,field_475,field_480,field_482'.split(",");

GetAllFieldsIds1();

function GetAllFieldsIds1() {



    $.ajax({
        type: "GET",
        url: "https://us-east-1-builder-read.knack.com/v1/objects/object_65/records?page=1&rows_per_page=1000&_=1566204508992",
        headers: {
            'X-Knack-Application-Id': API_ID,
            "X-Knack-REST-API-Key": API_Key
        },

        success: function (res) {
            var rcds = res.records;
            for (var x = 0; x < rcds.length; x++) {
                allFields1.push(rcds[x].field_990);
                allFields_destination1.push(rcds[x].field_992);
            }
            console.log(allFields)
        }
    });

}



$(document).on('knack-scene-render.scene_456', function (event, view, data) {
    Knack.showSpinner();
    setTimeout(function () {



        var options = $("#view_986 #connection-picker-radio-field_999 .control");
        console.log(options);
        for (var x = 0; x < options.length - 1; x++) {
            console.log($(options[x]).find("span").html(), $(options[options.length - 1]).find("span").html())
            if ($(options[x]).find("span").html() == $(options[options.length - 1]).find("span").html()) {
                $(options[options.length - 1]).closest(".control").remove();
                break;
            }

        }
        Knack.hideSpinner();
    }, 3000);
});



$(document).on('knack-record-create.view_174', function (event, view, data) {
    //return;
    var data1 = {};
    data1.field_122 = data.field_122;
    $.ajax({
        type: "PUT",
        url: "https://us-east-1-builder-read.knack.com/v1/objects/object_9/records/" + data.id,
        headers: {
            'X-Knack-Application-Id': API_ID,
            "X-Knack-REST-API-Key": API_Key
        },
        data: data1,
        success: function (res) {
            var views = Knack.views;
            for (var x = 0; x < views.length; x++) {
                views[x].fetch();
            }

        }
    });
});




/*Freeze column */



$(document).on("knack-view-render.view_577", function (event, view, data) {


    // Parameters are (a) view; (b) columns to freeze; (c) rows to freeze; (d) Unique table ID of the scene
});




/* Function to freeze headers and columns */
function freezeColumn(view, cols, headers, tableNumber) {

    var v = document.getElementById(view);

    //	Browser Engine Detection

    var transformProp = "transform";

    if (window.CSS) {

        if (window.CSS.supports("-o-transform", "translate(1px, 1px)")) {
            transformProp = "-o-transform";
        }
        else if (window.CSS.supports("-ms-transform", "translate(1px, 1px)")) {
            transformProp = "-ms-transform";
        }
        else if (window.CSS.supports("-moz-transform", "translate(1px, 1px)")) {
            transformProp = "-moz-transform";
        }
        else if (window.CSS.supports("-webkit-transform", "translate(1px, 1px)")) {
            transformProp = "-webkit-transform";
        }
        else if (window.CSS.supports("transform", "translate(1px, 1px)")) {
            transformProp = "transform";
        }
    }



    var wrapEl = v.getElementsByClassName("kn-table-wrapper")[0];
    var tableEl = v.getElementsByClassName("kn-table")[0];

    wrapEl.id = ("view_wrap_" + tableNumber);
    tableEl.id = ("view_table_" + tableNumber);

    for (var i = 0, row; row = tableEl.rows[i]; i++) {

        //iterate through rows

        if (i < headers) {
            for (var j = 0, headerCell; headerCell = row.cells[j]; j++) {
                if (j < cols) {
                    row.cells[j].classList.add("freeze-corner");
                } else {
                    row.cells[j].classList.add("freeze-header");
                }
            }
        } else {
            for (var j = 0; j < cols; j++) {

                tableEl.rows[i].cells[j].classList.add("freeze-column");

                if (i % 2 == 0) {
                    row.cells[j].style.backgroundColor = "#f8f8f8";
                } else {
                    row.cells[j].style.backgroundColor = "white";
                }
            }
        }
    }

    var leftHeaders = tableEl.querySelectorAll('.freeze-column');
    var topHeaders = tableEl.querySelectorAll('.freeze-header');
    var tableCorner = tableEl.querySelectorAll('.freeze-corner');

    wrapEl.addEventListener('scroll', function () {

        var x = wrapEl.scrollLeft;
        var y = wrapEl.scrollTop;

        tableCorner.forEach(function (tableCorner) {
            tableCorner.setAttribute('style', tableCorner.style.cssText + transformProp + ': ' + translate(x, y) + ';');
        });

        leftHeaders.forEach(function (leftHeader) {
            leftHeader.setAttribute('style', leftHeader.style.cssText + transformProp + ': ' + translate(x, 0) + ';');
        });

        topHeaders.forEach(function (topHeader) {
            topHeader.setAttribute('style', topHeader.style.cssText + transformProp + ': ' + translate(0, y) + ';');
        });
    });
}


/* Function to make the transform translate a little clearer */
function translate(x, y) {

    return 'translate(' + x + 'px, ' + y + 'px)';
}




$(document).on('knack-view-render.view_856', function (event, scene) {

    freezeColumn("view_856", 1, 1, 1); // Parameters are (a) view; (b) columns to freeze; (c) rows to freeze; (d) Unique table ID of the scene


});
// === TEST ONLY: GitHub version label (remove after the update test) ===
window.GH_CODE_VERSION = 'v2';
$(document).on('knack-scene-render.any', function () {
    if (!document.getElementById('gh-version-label')) {
        $('body').append('<div id="gh-version-label" style="position:fixed;bottom:8px;right:8px;z-index:9999;background:#0b5a47;color:#fff;font:12px sans-serif;padding:4px 8px;border-radius:4px;">Loaded from GitHub · v2</div>');
    }
});
