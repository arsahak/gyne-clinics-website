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
          Urinary incontinence affects millions of women worldwide, yet many
          suffer in silence due to embarrassment. It’s important to understand
          that incontinence is a medical condition, not a normal part of aging,
          and effective treatments are available. Whether you experience
          occasional leaks or more severe symptoms, help is available.
        </Text>
      </Intro>

      <Section number={1} title="Types of Urinary Incontinence">
        <Text>
          Understanding the type of incontinence you have is the first step
          toward effective treatment.
        </Text>
        <CheckList>
          <CheckItem>
            Stress Incontinence: Leakage during activities that increase
            abdominal pressure like coughing, sneezing, laughing, or exercise
          </CheckItem>
          <CheckItem>
            Urge Incontinence (Overactive Bladder): Sudden, intense urge to
            urinate followed by involuntary leakage
          </CheckItem>
          <CheckItem>
            Mixed Incontinence: Combination of stress and urge incontinence
          </CheckItem>
          <CheckItem>
            Overflow Incontinence: Frequent or constant dribbling due to
            incomplete bladder emptying
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={2} title="Common Causes and Risk Factors">
        <Text>
          Several factors can contribute to the development of urinary
          incontinence:
        </Text>
        <CheckList>
          <CheckItem>
            Pregnancy and Childbirth: Vaginal delivery can weaken pelvic floor
            muscles and damage nerves
          </CheckItem>
          <CheckItem>
            Menopause: Decreased estrogen affects bladder and urethral tissue
            health
          </CheckItem>
          <CheckItem>
            Age: Natural weakening of bladder muscles and reduced capacity
          </CheckItem>
          <CheckItem>
            Obesity: Extra weight increases pressure on bladder and pelvic floor
          </CheckItem>
          <CheckItem>
            Chronic Coughing: From smoking or respiratory conditions
          </CheckItem>
          <CheckItem>
            High-Impact Exercise: Without proper pelvic floor conditioning
          </CheckItem>
          <CheckItem>
            Previous Pelvic Surgery: Hysterectomy or other pelvic procedures
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={3} title="Conservative Treatment Options">
        <Text>
          Many cases of incontinence can be improved or resolved with
          non-surgical treatments:
        </Text>
        <CheckList>
          <CheckItem>
            Pelvic Floor Exercises (Kegels): Strengthen muscles supporting
            bladder, effective for stress incontinence
          </CheckItem>
          <CheckItem>
            Bladder Training: Gradually increasing intervals between bathroom
            visits
          </CheckItem>
          <CheckItem>
            Lifestyle Modifications: Weight loss, reducing caffeine and alcohol,
            managing fluid intake
          </CheckItem>
          <CheckItem>
            Electrical Stimulation: Uses mild electrical currents to strengthen
            pelvic floor muscles
          </CheckItem>
          <CheckItem>
            Pessary Devices: Support devices inserted into vagina to reduce
            pressure on bladder
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={4} title="Medical Treatments">
        <Text>
          When conservative measures aren’t sufficient, medical treatments can
          provide significant relief:
        </Text>
        <CheckList>
          <CheckItem>
            Medications: Anticholinergics for overactive bladder, topical
            estrogen for postmenopausal women
          </CheckItem>
          <CheckItem>
            Botox Injections: For overactive bladder, relaxes bladder muscle to
            increase capacity
          </CheckItem>
          <CheckItem>
            Bulking Agents: Injected around urethra to improve closure
          </CheckItem>
          <CheckItem>
            Nerve Stimulation: Sacral nerve stimulation or percutaneous tibial
            nerve stimulation
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={5} title="Surgical Options">
        <Text>
          For severe cases or when other treatments haven’t worked, surgical
          procedures offer long-term solutions:
        </Text>
        <CheckList>
          <CheckItem>
            Tension-Free Vaginal Tape (TVT): Minimally invasive procedure
            creating a supportive sling
          </CheckItem>
          <CheckItem>
            Colposuspension: Lifts and supports bladder neck
          </CheckItem>
          <CheckItem>
            Artificial Urinary Sphincter: For severe stress incontinence
          </CheckItem>
          <CheckItem>
            Bladder Augmentation: Increases bladder capacity for severe
            overactive bladder
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={6} title="When to Seek Help">
        <Text>
          Don’t wait to discuss urinary incontinence with a specialist. Seek
          help if:
        </Text>
        <CheckList>
          <CheckItem>
            Incontinence affects your daily activities or quality of life
          </CheckItem>
          <CheckItem>
            You avoid social situations due to fear of leakage
          </CheckItem>
          <CheckItem>
            You experience sudden onset of incontinence
          </CheckItem>
          <CheckItem>
            Leakage is accompanied by pain, blood in urine, or difficulty
            emptying bladder
          </CheckItem>
          <CheckItem>
            Conservative measures haven’t provided adequate relief
          </CheckItem>
        </CheckList>
      </Section>

      <Conclusion>
        Urinary incontinence is a treatable condition, and you don’t have to
        live with it. At GyneClinics, our urogynaecology specialists offer
        comprehensive assessment and personalized treatment plans. From
        conservative pelvic floor therapy to advanced surgical options, we’ll
        work with you to find the most appropriate solution. Don’t let
        embarrassment prevent you from seeking help – book a confidential
        consultation today.
      </Conclusion>
    </BlogLayout>
  );
}
