
function launchBrowser(browser){
    if (browser== "chrome") {
        console.log("The brower name is Chrome");
}else{
        console.log("The brower name is different browser");
    }    
}
function runTests(testType){
    switch (testType) {
        case "smoke":
            console.log("Run Smoke test" );
        break;
        case "sanity":
            console.log("Run Sanity test" );
        break;
        case "Regression":
            console.log("Run Regression test" );
        break;
        default:
            console.log("Default Smoke test" );
        break;
    }
}
launchBrowser("chrome");
runTests("smoke");