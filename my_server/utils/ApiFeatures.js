class ApiFeatures {
  constructor(mongooQuery, allQueres) {
    this.mongooQuery = mongooQuery;
    this.allQueres = allQueres;
  }

  filter() {
    const skipParameters = ["page", "sort", "limit", "fields", "keyword"];
    let queresForFilter = { ...this.allQueres };
    skipParameters.forEach((element) => {
      delete queresForFilter[element];
    });

    let allQueresString = JSON.stringify(queresForFilter);
    allQueresString = allQueresString.replace(
      /\b(gte|lte|gt|lt|eq)\b/g,
      (match) => `$${match}`
    );
    this.mongooQuery = this.mongooQuery.find(JSON.parse(allQueresString));
    return this;
  }
  sort() {
    if (this.allQueres?.sort) {
      let sortQuery = this.allQueres.sort.split(",").join(" ");
      this.mongooQuery = this.mongooQuery.sort(sortQuery);
    } else {
      this.mongooQuery = this.mongooQuery.sort("-createdAt");
    }
    return this;
  }
  fieldsSelect() {
    if (this.allQueres?.fields) {
      let fieldsQuery = this.allQueres.fields.split(",").join(" ");
      this.mongooQuery = this.mongooQuery.select(fieldsQuery);
    } else {
      this.mongooQuery = this.mongooQuery.select("-__v");
    }
    return this;
  }
  search() {
    if (this.allQueres?.keyword?.trim()) {
      const searchQuery = this.allQueres.keyword.trim();
      const searchFields = ["title", "description", "name"]; // يمكنك تعديل الحقول هنا

      const query = {
        $or: searchFields.map((field) => ({
          [field]: { $regex: searchQuery, $options: "i" },
        })),
      };
      this.mongooQuery = this.mongooQuery.find(query);
    }
    return this;
  }
  pagination(docCount) {
    const page = Math.max(Number(this.allQueres?.page) || 1, 1);
    const limit = Math.max(Number(this.allQueres?.limit) || 10, 1);
    const skip = (page - 1) * limit;
    const pageCount = Math.ceil(docCount / limit);
    const pageInfo = { page, limit, pageCount };
    if (page > 1) {
      pageInfo.prev = page - 1;
    }
    if (page < pageCount) {
      pageInfo.next = page + 1;
    }
    this.mongooQuery = this.mongooQuery.skip(skip).limit(limit);
    this.pageRuselts = pageInfo;
    return this;
  }
}
module.exports = ApiFeatures;
