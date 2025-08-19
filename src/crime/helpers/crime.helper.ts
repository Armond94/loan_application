  import { CriminalRateResponseDto } from '../dto/crime.dto';
  
  export function formatCrimeBreakdown(crimeData: any): CriminalRateResponseDto[] {
    if (!crimeData || !crimeData["Crime BreakDown"]) {
      return [];
    }
  
    return crimeData["Crime BreakDown"].map((item: any) => {
      const categoryKey = Object.keys(item).find((key) => key !== "0")!;
      const summary = item["0"];
  
      let category = categoryKey.replace(" Crime Rates", "");
      if (category === "Other") category = "Other Crimes";
  
      const totalRate =
        summary[`Total ${category} Crime`] ||
        summary[`Total ${category} Rate`] ||
        "N/A";
      const grade =
        summary[`Total ${category} Crime Score`] ||
        summary[`Total ${category} Score`] ||
        "N/A";
  
      return {
        category,
        totalRate,
        grade,
        breakdown: item[categoryKey],
      };
    });
}
  