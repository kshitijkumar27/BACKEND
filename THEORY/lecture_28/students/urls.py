path(
    "external/<int:post_id>/",
    views.external_data_view,
    name="external-data",
),
