import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const subjects = [
  { code: "MATH", name: "Mathematics", phase: "Senior/FET" },
  { code: "MATHLIT", name: "Mathematical Literacy", phase: "FET" },
  { code: "ENG_HL", name: "English Home Language", phase: "Senior/FET" },
  { code: "ENG_FAL", name: "English First Additional Language", phase: "Senior/FET" },
  { code: "AFR_FAL", name: "Afrikaans FAL", phase: "Senior/FET" },
  { code: "ISIZULU", name: "isiZulu", phase: "Senior/FET" },
  { code: "ISIXHOSA", name: "isiXhosa", phase: "Senior/FET" },
  { code: "SEPEDI", name: "Sepedi", phase: "Senior/FET" },
  { code: "SETSWANA", name: "Setswana", phase: "Senior/FET" },
  { code: "SESOTHO", name: "Sesotho", phase: "Senior/FET" },
  { code: "XITSONGA", name: "Xitsonga", phase: "Senior/FET" },
  { code: "SISWATI", name: "siSwati", phase: "Senior/FET" },
  { code: "TSHIVENDA", name: "Tshivenda", phase: "Senior/FET" },
  { code: "ISINDEBELE", name: "isiNdebele", phase: "Senior/FET" },
  { code: "NS", name: "Natural Sciences", phase: "Senior" },
  { code: "SOCSCI", name: "Social Sciences", phase: "Senior" },
  { code: "GEO", name: "Geography", phase: "FET" },
  { code: "HIST", name: "History", phase: "FET" },
  { code: "TECH", name: "Technology", phase: "Senior" },
  { code: "EMS", name: "EMS", phase: "Senior" },
  { code: "LO", name: "Life Orientation", phase: "Senior/FET" },
  { code: "CA", name: "Creative Arts", phase: "Senior" },
  { code: "PHYSCI", name: "Physical Sciences", phase: "FET" },
  { code: "LIFESCI", name: "Life Sciences", phase: "FET" },
  { code: "ACC", name: "Accounting", phase: "FET" },
  { code: "BS", name: "Business Studies", phase: "FET" },
  { code: "ECON", name: "Economics", phase: "FET" },
  { code: "CAT", name: "Computer Applications Technology", phase: "FET" },
  { code: "IT", name: "Information Technology", phase: "FET" },
  { code: "EGD", name: "Engineering Graphics & Design", phase: "FET" },
  { code: "TOUR", name: "Tourism", phase: "FET" },
  { code: "CONS", name: "Consumer Studies", phase: "FET" },
  { code: "DRAMA", name: "Dramatic Arts", phase: "FET" },
  { code: "VISART", name: "Visual Arts", phase: "FET" },
  { code: "MUSIC", name: "Music", phase: "FET" },
  { code: "AGRISCI", name: "Agricultural Sciences", phase: "FET" },
  { code: "AGRIMP", name: "Agricultural Management Practices", phase: "FET" },
  { code: "AGRITECH", name: "Agricultural Technology", phase: "FET" },
  { code: "REL", name: "Religion Studies", phase: "FET" }
];

const sampleLessons: Record<string, string[]> = {
  MATH: ["Integers and number operations", "Fractions and ratios", "Algebraic expressions", "Linear equations", "Geometry basics", "Data handling", "Probability intro", "Financial maths", "Functions and graphs", "Trigonometry basics"],
  ENG_HL: ["Comprehension strategies", "Summary writing", "Transactional writing", "Literature response", "Language structures", "Essay planning"],
  ENG_FAL: ["Reading for meaning", "Vocabulary in context", "Summary skills", "Essay framework", "Poetry response", "Grammar essentials"],
  NS: ["Matter and materials", "Chemical reactions", "Energy transfer", "Earth systems", "Cells and life", "Ecosystems"],
  PHYSCI: ["Vectors and motion", "Newton laws", "Electric circuits", "Acids and bases", "Organic molecules", "Rate and equilibrium"],
  LIFESCI: ["Cell structure", "Genetics", "Evolution", "Human systems", "Ecology", "Biodiversity"],
  SOCSCI: ["Map skills", "Climate regions", "Early African kingdoms", "Colonial impact", "Resources and trade", "Democracy and rights"],
  GEO: ["Geomorphology", "Climate and weather", "Rural settlements", "Economic geography", "Mapwork", "GIS intro"],
  HIST: ["World wars overview", "Cold war", "South African liberation", "Apartheid and resistance", "Democracy transition", "Source analysis"],
  LO: ["Goal setting", "Study skills", "Career pathways", "Health and wellness"]
};

function generateCurriculum(subjectId: string, code: string) {
  const rows = [];
  for (let grade = 7; grade <= 12; grade += 1) {
    for (let term = 1; term <= 4; term += 1) {
      const lessons = sampleLessons[code] ?? ["CAPS topic scaffold 1", "CAPS topic scaffold 2"];
      lessons.forEach((title, index) => {
        rows.push({
          grade,
          subjectId,
          term,
          topic: `${title} - Term ${term}`,
          lessonTitle: grade >= 10 ? `${title} (FET Focus)` : title,
          lessonOrder: index + 1,
          contentJson: {
            explanation: `CAPS-aligned explanation for Grade ${grade} ${title}.`,
            workedExample: `Step-by-step worked example for ${title}.`,
            miniCheck: [
              { question: "Quick check 1", type: "mcq" },
              { question: "Quick check 2", type: "short-answer" }
            ],
            explainSimpler: true,
            explainDeeper: true,
            commonMistakes: ["Skipping units", "Not showing steps"],
            realWorldExample: "South African contextual example"
          },
          difficultyTag: grade >= 10 ? "exam-ready" : "foundation",
          examObjective: grade === 12 ? `NSC objective for ${title}` : null,
          examSkills: grade === 12 ? ["time management", "command words"] : null,
          pastPapers: grade === 12 ? [{ title: "Sample Paper 1", year: 2023 }, { title: "Sample Paper 2", year: 2022 }] : null
        });
      });
    }
  }
  return rows;
}

async function main() {
  await prisma.curriculumNode.deleteMany();
  await prisma.subject.deleteMany();

  for (const subject of subjects) {
    const created = await prisma.subject.create({ data: subject });
    const curriculum = generateCurriculum(created.id, subject.code);
    await prisma.curriculumNode.createMany({ data: curriculum });
  }

  console.log("Seeded subjects and CAPS/NSC curriculum scaffold.");
}

main().finally(async () => prisma.$disconnect());
