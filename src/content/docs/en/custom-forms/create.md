---
title: Create a form
description: Create a custom form, add fields with conditions and calculations, and load responses from Excel.
---

Create a form with one question per field. You need write permission on Custom Forms.

![A custom form's fields](../../../../assets/images/custom-forms/custom-form-fields-en.webp)

## Create the form

1. Go to **Modules → Forms → Custom Forms**.
2. Click **New Custom Form**.
3. Enter the **Name** and save.

The **Code** is optional and unique; it can't start with 0 or be only digits. After saving, you land on the form's page.

## Add fields

1. On the **Fields** card, click **Add Field**.
2. Enter the **Name**. It's saved in lowercase and can't repeat within the form.
3. Choose the **Field type** and fill in its options.
4. Tick **Required** if the question is mandatory.
5. Save the field.

| Type | Use |
|---|---|
| **Text**, **Textarea** | Short or long text, with optional length or **Pattern**. |
| **Number** | Measurements, with optional **Minimum Value**, **Maximum Value** and **Step**. |
| **Descriptive Number** | A number read as text, such as a tree ID. |
| **Yes/No** | Yes or no. Can't be required. |
| **Select Field**, **Radio** | One option from a list. Add each with **Add Option**. |
| **Date**, **Date and Time** | A date, with or without time. |
| **Photo/File** | One file per field. |
| **Association** | A farm record (lot, supply, contractor…), set by the **Associated Model**. |
| **Calculated** | A formula over other fields. |

The type can't change once the field has answers.

## Show a field based on another answer

In **Dependency Field**, pick a Yes/No field on the same form and, in **Value**, **Yes** or **No**. The field only appears when that's true; while hidden, it isn't required.

## Calculate a value

In a **Calculated** field, click Number or Calculated fields to insert them, and add operators or functions (sqrt, round, min, max…). It's computed on submit: not shown while filling in, but shown on the response and in the export.

If your plan doesn't include calculations, the type shows as **Calculated (Upgrade Required)**.

## Reorder, duplicate and delete fields

Drag a field to reorder it; the icons on its row edit, duplicate or delete it. Deleting a field removes it, with its dependent fields, from future responses. Past responses keep it, and you can **Recover** the field from **Deleted fields**.

## Edit or delete the form

On **Form Details**, use the edit or delete icon. To delete, tick the confirmation box and click **Delete Form**.

:::caution
Deleting a form deletes all its responses and can't be undone.
:::

## Load responses from Excel

1. On the form's page, click **Download Template**.
2. Fill in one row per response.
3. Click **Bulk Upload**, choose the CSV or XLSX file and click **Upload**.

Each row becomes a submitted response under your name. Photo/File and dependent fields aren't included. You get an email when it's done.

## Related

- [Fill forms](/en/custom-forms/fill/)
- [Custom forms](/en/custom-forms/introduction/)
- [Bulk uploads](/en/advanced/bulk-uploads/)
