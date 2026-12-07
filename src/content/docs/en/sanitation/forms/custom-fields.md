---
title: Form questions
description: Add, reorder and delete the questions on a sanitation form, including conditional and calculated ones.
---

Questions are what the monitor answers during a route, at three levels:

- **Route Questions**: once per route. Lot and monitor are built in.
- **Tree Questions**: for each tree, or for each finding if the form logs findings.
- **Sample Questions**: for each sample in each section.

![Route and tree questions on a sanitation form](../../../../../assets/images/sanitation/sanitation-form-questions-en.webp)

<iframe class="video" src="https://www.youtube-nocookie.com/embed/kD6a_ZDLCv4?rel=0&amp;hl=en&amp;cc_lang_pref=en&amp;cc_load_policy=1" title="Arlo Sanitation Course 2 of 7: Questions and field types" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

*Video in Spanish with English subtitles, part 2 of 7 of the [Arlo Sanitation Course](https://www.youtube.com/playlist?list=PLMRWqJWwWRpA) (5:43).*

## Add a question

1. Open the form from **Modules → Sanitation → Forms**.
2. On the level's card, click **Add Question**.
3. Enter the **Name**: it's what the monitor sees.
4. Pick the **Field Type**: Text, Textarea, Number, Descriptive Number, Yes/No, Select Field, Radio, Date, Date and Time, Photo/File or Calculated.
5. Save the question.

**Descriptive Number** stores a number that is never summed or averaged, such as a tree ID. **View Guide** explains each type. The type can't change once the question has data.

Question options:

| Option | What it does |
|---|---|
| **Description** | Help text under the question on the phone. |
| **Dependency Field** and **Value** | Shows the question only when a Yes/No question at the same level has that value. |
| **Required** | The monitor must answer to move on. Not available on Yes/No or Calculated. |
| **Options** | The answers for Select Field and Radio. |
| **Validations** | Length and **Pattern** for text; **Minimum Value**, **Maximum Value** and **Step** for numbers. |
| **Result direction** | On Yes/No, Number and Calculated: **Higher is worse** (default), **Higher is better** or **Neutral**. Affects incidence and the Health Score. |
| **Derive tree presence from this quantity** | On sample-level numbers: the tree counts as positive when any sample is above 0. |

## Create a calculated question

Your plan must include calculated questions.

1. Pick **Calculated** as the field type.
2. Pick the **Calculation Level**: Route, Tree or Sample.
3. Build the formula by clicking **Direct fields**, **Aggregate fields** and **Global variables**, such as **Lot total trees**.
4. Use + − * /, parentheses and functions such as sqrt, log10, round(x, 2), min and max.

The value is computed when the route uploads, not on the phone. If you change the formula, Arlo recalculates past routes.

## Reorder, duplicate and delete questions

- Drag rows to change the order.
- **Duplicate** copies a question.
- **Preview** shows each level as the monitor sees it.
- A deleted question moves to **Deleted fields** and keeps its results. **Recover** brings it back.

:::caution
Deleting a question also deletes the questions that depend on it and the alerts that use it.
:::

Phones must download the forms again to get the changes.

## Set up alerts

On the form's **Alerts** card, **Create Alert** or **Configure with AI** create alerts that notify you when a result crosses a threshold. See [Sanitation alerts](/en/alerts/configure/).

## Related

- [Sanitation forms](/en/sanitation/forms/guide/)
- [Sanitation alerts](/en/alerts/configure/)
- [Sanitation reports](/en/sanitation/reports/)
