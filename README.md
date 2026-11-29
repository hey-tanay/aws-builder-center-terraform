# AWS Builder Center showcase (Terraform)

Terraform creates an S3 bucket, turns on static website hosting, and uploads the site files.

## Files uploaded to the bucket
- `website/index.html`
- `website/styles.css`
- `website/app.js`

Add any file to `website/` (images, fonts) and it is uploaded on the next `terraform apply`.

## Deploy
```bash
cp terraform.tfvars.example terraform.tfvars   # optional
terraform init
terraform apply
```
Open the `website_url` output. Edit files in `website/` and run `terraform apply` again to update.

## Remove everything
```bash
terraform destroy
```

## Notes
- The bucket is public by design (that is how S3 website hosting works). If apply fails on the
  bucket policy, your account has "Block Public Access" turned on at account level; turn it off
  for this account or use a CloudFront setup instead.
- S3 website endpoints serve HTTP only.
- Voucher rules, dates and eligibility are set by AWS. Confirm them on https://builder.aws.com.
