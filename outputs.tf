output "website_url" {
  description = "Open this link to see the live showcase."
  value       = "http://${aws_s3_bucket_website_configuration.site.website_endpoint}"
}

output "bucket_name" {
  description = "S3 bucket that stores the site files."
  value       = aws_s3_bucket.site.id
}

output "uploaded_files" {
  description = "Files Terraform placed in the bucket."
  value       = sort(keys(aws_s3_object.site))
}
