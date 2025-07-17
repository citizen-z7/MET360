function extractTimeSeriesByAirport(hourlyDataArray) {
  const airportMap = {};

  for (const hourData of hourlyDataArray) {
    const features = Array.isArray(hourData)
      ? hourData
      : Array.isArray(hourData.features)
        ? hourData.features
        : [];

    for (const feature of features) {
      const props = feature?.properties;
      const id = props?.id;
      if (!id || props.temp == null) continue;

      if (!airportMap[id]) {
        airportMap[id] = [];
      }

      airportMap[id].push({
        temp: props.temp ?? 0,
        dewp: props.dewp ?? 0,
        visib: parseFloat(String(props.visib ?? "0").replace("+", "")) || 0,
        wdir: props.wdir ?? "VRB",
        wspd: props.wspd ?? 0,
        cloud: props.cover === 'CLR' ? 0 : 1,
        altim: props.altim ?? 0,
        slp: props.slp ?? 0,
        lon: feature.geometry?.coordinates?.[0] ?? 0,
        cover: props.cover ?? "UNK",
        fltcat: props.fltcat ?? "VFR",
        timestamp: props.time ?? new Date().toISOString()
      });

    }
  }

  return airportMap;
}

module.exports = extractTimeSeriesByAirport;
