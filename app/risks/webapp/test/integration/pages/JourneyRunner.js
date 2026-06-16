sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"risks/test/integration/pages/RisksList",
	"risks/test/integration/pages/RisksObjectPage"
], function (JourneyRunner, RisksList, RisksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('risks') + '/test/flp.html#app-preview',
        pages: {
			onTheRisksList: RisksList,
			onTheRisksObjectPage: RisksObjectPage
        },
        async: true
    });

    return runner;
});

