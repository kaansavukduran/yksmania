export const populationSeriesTitle = "Türkiye ve dünya nüfusunu karşılaştır";

// World Development Indicators, SP.POP.TOTL snapshot updated 2026-11-11.
// Year, Türkiye and World. Values are midyear population estimates in people.
export const populationSeries = [
  { year: 1990, turkey: 56_015_628, world: 5_298_962_018 },
  { year: 1991, turkey: 57_009_887, world: 5_388_203_305 },
  { year: 1992, turkey: 57_990_118, world: 5_476_822_930 },
  { year: 1993, turkey: 58_999_167, world: 5_564_459_142 },
  { year: 1994, turkey: 60_033_836, world: 5_650_534_421 },
  { year: 1995, turkey: 61_024_503, world: 5_736_205_135 },
  { year: 1996, turkey: 61_951_134, world: 5_822_327_903 },
  { year: 1997, turkey: 62_852_966, world: 5_908_180_322 },
  { year: 1998, turkey: 63_734_383, world: 5_993_730_786 },
  { year: 1999, turkey: 64_591_923, world: 6_078_069_822 },
  { year: 2000, turkey: 65_425_961, world: 6_161_528_496 },
  { year: 2001, turkey: 66_245_128, world: 6_244_739_668 },
  { year: 2002, turkey: 67_048_795, world: 6_327_171_255 },
  { year: 2003, turkey: 67_831_730, world: 6_409_352_386 },
  { year: 2004, turkey: 68_592_617, world: 6_492_354_627 },
  { year: 2005, turkey: 69_329_557, world: 6_575_410_029 },
  { year: 2006, turkey: 70_045_349, world: 6_659_536_021 },
  { year: 2007, turkey: 70_158_112, world: 6_744_049_498 },
  { year: 2008, turkey: 71_051_678, world: 6_830_080_867 },
  { year: 2009, turkey: 72_039_206, world: 6_916_168_196 },
  { year: 2010, turkey: 73_142_150, world: 7_000_860_073 },
  { year: 2011, turkey: 74_223_629, world: 7_086_704_141 },
  { year: 2012, turkey: 75_175_827, world: 7_176_482_165 },
  { year: 2013, turkey: 76_147_624, world: 7_265_404_737 },
  { year: 2014, turkey: 77_181_884, world: 7_353_532_223 },
  { year: 2015, turkey: 78_218_479, world: 7_441_084_771 },
  { year: 2016, turkey: 79_277_962, world: 7_528_221_579 },
  { year: 2017, turkey: 80_312_698, world: 7_613_788_655 },
  { year: 2018, turkey: 81_407_204, world: 7_696_159_728 },
  { year: 2019, turkey: 82_579_440, world: 7_777_162_476 },
  { year: 2020, turkey: 83_384_680, world: 7_853_863_139 },
  { year: 2021, turkey: 84_147_318, world: 7_919_567_995 },
  { year: 2022, turkey: 84_979_913, world: 7_988_550_201 },
  { year: 2023, turkey: 85_325_965, world: 8_062_923_417 },
  { year: 2024, turkey: 85_518_661, world: 8_140_897_523 },
];

export const firstPopulationYear = populationSeries[0].year;
export const lastPopulationYear = populationSeries[populationSeries.length - 1].year;
export type PopulationPlace = "turkey" | "world";

export function populationIndex(value: number, place: PopulationPlace) {
  return 100 * value / populationSeries[0][place];
}
