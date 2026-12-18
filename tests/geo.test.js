import test from 'node:test';import assert from 'node:assert/strict';import {mercator,lonLat,bounds,pointInPolygon,area,exportURL,queryURL,center} from '../geo.js';import {polygonIntervals,lineHits,interpolate,sectionLength} from '../section.js';
test('Web Mercator round trip',()=>{const p=lonLat(...mercator(-81.584,37.432));assert.ok(Math.abs(p[0]+81.584)<1e-8);assert.ok(Math.abs(p[1]-37.432)<1e-8)});
test('map bounds',()=>assert.deepEqual(bounds(0,0,100,200,2),[-25,-50,25,50]));
test('point in polygon and area',()=>{const p=[[0,0],[4,0],[4,4],[0,4]];assert.equal(pointInPolygon(2,2,p),true);assert.equal(pointInPolygon(5,5,p),false);assert.equal(area(p),16)});
test('service URL explicitly requests CRS and layers',()=>{const u=new URL(exportURL('https://example.com/MapServer',[1,2,3,4],640,480,[0]));assert.equal(u.searchParams.get('bboxSR'),'3857');assert.equal(u.searchParams.get('layers'),'show:0');assert.equal(u.searchParams.get('size'),'640,480')});
test('parcel query uses spatial intersection',()=>{const u=new URL(queryURL('https://example.com/MapServer',center));assert.equal(u.searchParams.get('spatialRel'),'esriSpatialRelIntersects');assert.equal(JSON.parse(u.searchParams.get('geometry')).spatialReference.wkid,3857)});

test('cut intersects polygon with an interior hole',()=>{const rings=[[[1,-1],[9,-1],[9,1],[1,1],[1,-1]],[[4,-.5],[6,-.5],[6,.5],[4,.5],[4,-.5]]];assert.deepEqual(polygonIntervals([0,0],[10,0],rings),[[.1,.4],[.6,.9]])});
test('stream and contour crossings use geometric intersection',()=>assert.deepEqual(lineHits([0,0],[10,0],[[[5,-2],[5,2]]]),[.5]));
test('interpolation does not extrapolate beyond observed samples',()=>{const s=[{t:.2,z:100},{t:.8,z:200}];assert.equal(interpolate(s,.5),150);assert.equal(interpolate(s,.1),null)});
test('section length is geographic rather than Web Mercator length',()=>{assert.ok(sectionLength(center,[center[0]+1000,center[1]])<1000)});
