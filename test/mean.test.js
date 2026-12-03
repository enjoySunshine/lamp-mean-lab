const test = require("node:test");
const assert = require("node:assert/strict");
const { clustersKmeans } = require("../index.js");
const { featureCollection, point } = require("@turf/helpers");

function lamps() {
  return featureCollection([
    point([0, 0], { name: "a" }),
    point([10, 10], { name: "b" }),
    point([0.4, 0.2], { name: "c" }),
    point([10.5, 9.6], { name: "d" })
  ]);
}

test("groups are written on the copy and the original stays plain", () => {
  const src = lamps();
  const grouped = clustersKmeans(src, { numberOfClusters: 2 });
  assert.notEqual(grouped, src);
  assert.equal(typeof grouped.features[0].properties.cluster, "number");
  assert.equal(grouped.features[0].properties.centroid.length, 2);
  assert.equal(src.features[0].properties.cluster, undefined);
  assert.equal(src.features[0].properties.name, "a");
});

test("zero groups is read back as the default count", () => {
  const options = { numberOfClusters: 0 };
  const grouped = clustersKmeans(lamps(), options);
  assert.equal(options.numberOfClusters > 0, true);
  assert.equal(typeof grouped.features[0].properties.cluster, "number");
});

test("rewriting puts the group on the original lamp", () => {
  const src = lamps();
  const grouped = clustersKmeans(src, { numberOfClusters: 2, mutate: true });
  assert.equal(grouped, src);
  assert.equal(typeof src.features[0].properties.cluster, "number");
  assert.equal(src.features[0].properties.name, "a");
});
