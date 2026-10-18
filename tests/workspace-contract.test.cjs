'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {validateManifest}=require('../lib/contract');
const label={'zh-CN':'示例','en-US':'Example'};
const manifest={schemaVersion:1,apiVersion:2,id:'example.dialog',version:'1.0.0',name:label,description:label,author:'Example',license:'MIT',mode:'trusted-native',entry:'main.js',permissions:[],commands:[{id:'open',title:label,description:label,contexts:['workspace'],effects:['read'],permissions:[],inputSchema:{type:'object'},outputSchema:{type:'object'}}]};
const check=options=>validateManifest({...manifest,workspace:{entry:'ui/index.html',title:label,...options}});
test('selection-only dialog is accepted without permanent navigation or platform',()=>{assert.equal(check({placement:'none',presentation:'dialog'}).workspace.placement,'none')});
test('selection-only dialog rejects page, implicit page and platform',()=>{for(const options of [{placement:'none'},{placement:'none',presentation:'page'},{placement:'none',presentation:'dialog',platform:'TWITTER'}])assert.throws(()=>check(options),/PLUGIN_WORKSPACE_INVALID/)});
test('sidebar and creator toolbar retain their contracts',()=>{
 assert.ok(check({}));assert.ok(check({placement:'sidebar',presentation:'page'}));assert.ok(check({placement:'creator-toolbar',presentation:'dialog',platform:'TWITTER'}));
 for(const options of [{placement:'sidebar',presentation:'dialog'},{placement:'sidebar',platform:'TWITTER'},{placement:'creator-toolbar',presentation:'dialog'},{placement:'creator-toolbar',presentation:'page',platform:'TWITTER'}])assert.throws(()=>check(options),/PLUGIN_WORKSPACE_INVALID/);
});
