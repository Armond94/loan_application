import {LoanEntity} from "libs/data-layer/entities/typeorm/loan.entity";
import {LoanDetailsResponseDto} from "../dto/loan.dto";

const crimeGradeMap: Record<string, number> = {
    "A+": 12,
    "A": 11,
    "A-": 10,
    "B+": 9,
    "B": 8,
    "B-": 7,
    "C+": 6,
    "C": 5,
    "C-": 4,
    "D+": 3,
    "D": 2,
    "D-": 1,
    "F": 0,
};

export function extractCrimeGradeNumber(zylalabResponse: any): number {
    if (!zylalabResponse?.Overall?.["Overall Crime Grade"]) {
        return -1;
    }

    const grade = zylalabResponse.Overall["Overall Crime Grade"];
    return crimeGradeMap[grade] ?? -1;
}

export function loanEntityResponseDTO(loan: LoanEntity): LoanDetailsResponseDto {
    return {
        id: loan.uuid,
        applicantName: loan.applicantName,
        eligible: loan.eligible,
        reason: loan.reason,
        creditScore: loan.creditScore,
        monthlyIncome: Number(loan.monthlyIncome) || 0,
        requestedAmount: Number(loan.requestedAmount) || 0,
        loanTermMonths: loan.loanTermMonths ?? 0,
        crimeGrade: loan.crimeGrade ?? 0,
    };
}