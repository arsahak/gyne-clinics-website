import BlogLayout from "../shared/BlogLayout";
import {
  CheckItem,
  CheckList,
  Conclusion,
  Intro,
  Section,
  Text,
} from "../shared/parts";
import { info } from "./info";

export default function Blog() {
  return (
    <BlogLayout info={info}>
      <Intro>
        <Text>
          Prevention is always better than cure. Regular gynaecological
          screening is one of the most important things you can do for your
          health. These routine checks can detect problems early when they’re
          most treatable, potentially saving your life. Yet many women skip
          these vital appointments due to busy schedules, anxiety, or simply not
          understanding their importance.
        </Text>
      </Intro>

      <Section number={1} title="Cervical Screening (Smear Test)">
        <Text>
          Cervical screening is one of the best ways to protect against cervical
          cancer. It checks for HPV (human papillomavirus) and abnormal cells.
        </Text>
        <CheckList>
          <CheckItem>
            Recommended every 3 years for women aged 25-49
          </CheckItem>
          <CheckItem>
            Every 5 years for women aged 50-64
          </CheckItem>
          <CheckItem>
            Detects precancerous changes before cancer develops
          </CheckItem>
          <CheckItem>
            Cervical cancer is highly preventable with regular screening
          </CheckItem>
          <CheckItem>
            Takes only 5 minutes and could save your life
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={2} title="Breast Examination and Mammography">
        <Text>
          Breast cancer is the most common cancer in UK women. Early detection
          dramatically improves survival rates.
        </Text>
        <CheckList>
          <CheckItem>
            Monthly self-examination at home
          </CheckItem>
          <CheckItem>
            Clinical breast exam during annual well-woman check
          </CheckItem>
          <CheckItem>
            Mammography screening every 1-2 years from age 40-50
          </CheckItem>
          <CheckItem>
            Annual mammograms recommended from age 50
          </CheckItem>
          <CheckItem>
            Earlier screening if family history of breast cancer
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={3} title="Sexual Health Screening">
        <Text>
          Many sexually transmitted infections (STIs) have no symptoms but can
          cause serious health problems if untreated.
        </Text>
        <CheckList>
          <CheckItem>
            Annual screening recommended if sexually active
          </CheckItem>
          <CheckItem>
            More frequent testing if multiple partners or new partner
          </CheckItem>
          <CheckItem>
            Tests for chlamydia, gonorrhea, HIV, syphilis, hepatitis
          </CheckItem>
          <CheckItem>
            Early treatment prevents complications like infertility
          </CheckItem>
          <CheckItem>
            All testing is confidential and judgment-free
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={4} title="Pelvic Examination">
        <Text>
          A pelvic exam allows your doctor to check your reproductive organs for
          any abnormalities.
        </Text>
        <CheckList>
          <CheckItem>
            Checks uterus, ovaries, cervix, and vaginal health
          </CheckItem>
          <CheckItem>
            Detects fibroids, cysts, or other growths
          </CheckItem>
          <CheckItem>
            Assesses pelvic floor strength
          </CheckItem>
          <CheckItem>
            Identifies prolapse or other structural issues
          </CheckItem>
          <CheckItem>
            Recommended annually or as advised by your doctor
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={5} title="Additional Screenings and Tests">
        <Text>
          Depending on your age, health history, and risk factors, your
          well-woman exam may include:
        </Text>
        <CheckList>
          <CheckItem>
            Blood Pressure Check: Cardiovascular health monitoring
          </CheckItem>
          <CheckItem>
            BMI Assessment: Weight management guidance
          </CheckItem>
          <CheckItem>
            Cholesterol Testing: Heart disease risk evaluation
          </CheckItem>
          <CheckItem>
            Diabetes Screening: Blood sugar level checks
          </CheckItem>
          <CheckItem>
            Thyroid Function: Hormone level assessment
          </CheckItem>
          <CheckItem>
            Bone Density Scan: Osteoporosis screening for postmenopausal women
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={6} title="Overcoming Barriers to Screening">
        <Text>
          We understand that many women find these examinations stressful.
          Here’s how we make it easier:
        </Text>
        <CheckList>
          <CheckItem>
            Female practitioners available if preferred
          </CheckItem>
          <CheckItem>
            Private, comfortable examination rooms
          </CheckItem>
          <CheckItem>
            Clear explanation of each step before proceeding
          </CheckItem>
          <CheckItem>
            Chaperones available on request
          </CheckItem>
          <CheckItem>
            Flexible appointment times including evenings and weekends
          </CheckItem>
          <CheckItem>
            Same-day results for many tests
          </CheckItem>
        </CheckList>
      </Section>

      <Conclusion>
        Your annual well-woman examination is an investment in your long-term
        health and wellbeing. These routine screenings can detect problems
        early, provide peace of mind, and keep you healthy for years to come. At
        GyneClinics, we make these important checks as comfortable and
        convenient as possible. Don’t put off this vital appointment – schedule
        your well-woman exam today.
      </Conclusion>
    </BlogLayout>
  );
}
