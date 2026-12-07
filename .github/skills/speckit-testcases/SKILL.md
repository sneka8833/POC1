---
name: "speckit-testcases"
description: "Generate structured manual test cases in Markdown and Excel from an approved Spec Kit feature specification."
compatibility: "Requires a Spec Kit project structure, Python, and openpyxl."
metadata:
  author: "Project QA Team"
  source: "Custom project skill"
---

# Spec Kit Test Case Generation

## User Input

```text
$ARGUMENTS
```

Consider the user's input before proceeding. If a feature folder or additional instructions are provided, use them.

## Objective

Generate manual test cases from the approved feature specification and create exactly two output files:

1. `testcase.md`
2. `testcase.xlsx`

Both files MUST be saved directly inside the selected feature directory, alongside `spec.md`, `plan.md`, and `tasks.md`.

Do not create a `qa` subfolder or any additional scenario documents, traceability matrices, or output files.

## Step 1: Identify the Feature Directory

- Use the feature directory specified by the user.
- If none is specified, identify the current feature directory under `specs/`.
- Confirm that `spec.md` exists.
- Do not create a new feature directory when an existing one is selected.

## Step 2: Read Source Documents

Read the following documents when available:

1. `spec.md` - primary source of requirements and acceptance scenarios.
2. `plan.md` - implementation context and technical constraints.
3. `tasks.md` - implementation scope and completed work.
4. `data-model.md` - relevant data entities and relationships.
5. Relevant project constitution or QA guidance, if available.

The approved `spec.md` is the primary source of truth.

Existing test-case documents may be consulted for formatting guidance, but must not override the latest approved specification.

If documents conflict, follow the latest approved requirement and report any unresolved conflict to the user.

## Step 3: Analyze Requirements

Identify:

- Functional requirements.
- User stories and acceptance scenarios.
- Positive scenarios.
- Negative scenarios.
- Boundary conditions.
- Validation rules.
- Error handling.
- Browser coverage.
- Test data and prerequisites.
- Explicit exclusions and out-of-scope behavior.

Create test cases that cover all applicable requirements and acceptance scenarios.

Avoid duplicate test cases unless they validate genuinely different behavior.

Do not invent requirements, UI behavior, validation rules, test data, or expected results.

If a requirement does not define a specific format, length, calculation, or behavior, do not assume one.

## Step 4: Test Case Design Rules

Include applicable test types:

- Positive
- Negative
- Boundary
- Functional
- Validation
- Cross-browser
- Regression

Every test case MUST have:

- A unique ID, such as `TC-SD-001`.
- Work Item Type set to `Test Case`.
- A meaningful title beginning with `Verified whether`.
- Numbered execution steps.
- A clear action for every step.
- A specific expected result for every step.
- Relevant requirement coverage.

Use simple, clear English.

Write steps in the order a manual tester would execute them.

Each test step must contain one understandable action and its corresponding expected result.

A test case containing multiple steps must use multiple rows, one row per step. Repeat the test case ID, Work Item Type, Title, Area Path, Assigned To, and State for each step row.

Do not combine all execution steps into one cell.

## Step 5: Required Output Columns

Both output files MUST contain these exact columns in this exact order:

1. ID
2. Work Item Type
3. Title
4. Test Step
5. Step Action
6. Step Expected
7. Area Path
8. Assigned To
9. State

Column rules:

- ID: Unique test case ID, such as `TC-SD-001`.
- Work Item Type: `Test Case`.
- Title: Must begin with `Verified whether`.
- Test Step: Sequential step number starting at 1 for each test case.
- Step Action: One clear manual execution action.
- Step Expected: The expected outcome of that action.
- Area Path: Use a project-provided value if explicitly available; otherwise leave blank.
- Assigned To: Leave blank unless the user provides an assignee.
- State: Use `Design` for newly generated test cases.

Do not add, remove, or rename columns.

## Step 6: Coverage and Accuracy Rules

- Cover all applicable functional requirements.
- Include positive, negative, and boundary cases where supported by the specification.
- Include all approved acceptance scenarios.
- Include browser coverage required by the latest specification.
- Do not assume equal sort values must have a fixed relative order when the specification allows ties.
- Do not assert tax rates or calculation formulas unless specified.
- Do not invent postal-code length or format restrictions.
- Do not use real customer or payment information.
- Use only approved demo accounts and synthetic test data.
- Do not expose passwords in test cases or reports.
- Include explicitly skipped or data-dependent scenarios as test cases when required by the specification, but clearly document their execution prerequisite.
- Do not mark a scenario as passed merely because it is skipped or lacks test data.
- Respect all out-of-scope requirements.

For browser coverage, follow the latest approved browser matrix. Do not restrict tests to Chromium if the specification requires Chromium, Firefox, and WebKit.

## Step 7: Generate testcase.md

Create `testcase.md` directly inside the feature directory.

The document must contain:

- Document title.
- Source specification.
- Creation date.
- Scope and execution notes.
- A Markdown table containing the nine required columns.
- All generated test cases and their individual execution steps.
- Brief coverage and prerequisite notes.

The Markdown table must contain the same test case data as the Excel workbook.

For multiple steps, repeat the test case details in each row.

Do not create a separate test-scenario document or traceability matrix.

## Step 8: Generate testcase.xlsx

Use Python with the `openpyxl` library.

First verify that `openpyxl` is available. Do not install npm packages or modify `package.json`.

Create one worksheet named `Test Cases`.

The worksheet must contain the nine required columns in the specified order and exactly the same test case rows as `testcase.md`.

Apply basic professional formatting:

- Bold header row.
- Freeze the header row.
- Enable filters.
- Adjust column widths for readability.
- Wrap text in action and expected-result cells.
- Use readable alignment.
- Preserve test case IDs as text.

Do not create additional worksheets unless explicitly requested.

You may use a temporary Python script to generate the workbook, but remove that temporary script after successful generation. The only permanent output files from this skill must be `testcase.md` and `testcase.xlsx`.

## Step 9: Validate Both Outputs

Before reporting completion:

1. Confirm both files exist in the feature directory.
2. Confirm both files contain the same test cases.
3. Confirm all nine columns are present in the correct order.
4. Confirm every test case has a unique ID.
5. Confirm step numbering starts at 1 for each test case.
6. Confirm multi-step cases have separate rows.
7. Confirm all applicable requirements and acceptance scenarios have coverage.
8. Confirm the latest browser coverage requirements are followed.
9. Confirm no unsupported requirements or expected results were invented.
10. Confirm no additional output documents were created.

If validation fails, correct the files and validate them again.

## Step 10: Completion Report

After successful generation, report:

- Feature directory used.
- Number of unique test cases generated.
- Number of execution-step rows.
- Coverage summary.
- Any scenarios requiring approved test data or remaining blocked.
- Confirmation that both output files were validated.

Provide the exact paths of `testcase.md` and `testcase.xlsx`.

Do not claim that test cases were executed. This skill generates manual test-case documentation only.