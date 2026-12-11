const SYSTEM_INFO = Object.freeze({name:'Windows',build:3,buildDate:'2026-12-11',developmentStage:'Alpha',language:'en-US'});
const t = key => window.translations[SYSTEM_INFO.language][key] || key;
